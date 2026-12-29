require("dotenv").config();

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "32kb" }));
app.use(express.static(__dirname));

const pathwaysPath = path.join(__dirname, "data", "pathways.json");
let rateLimit = new Map();

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function safeProfile(profile) {
  if (!profile || typeof profile !== "object") return {};
  const allowed = [
    "level", "branch", "city", "mathematics", "physics", "lifeSciences",
    "computerScience", "languages", "favoriteSubject", "interests",
    "learningStyle", "workStyle", "priority", "studyLocation", "ambitions"
  ];
  const result = {};
  allowed.forEach((key) => {
    if (profile[key] === undefined || profile[key] === null) return;
    if (Array.isArray(profile[key])) {
      result[key] = profile[key]
        .filter((value) => typeof value === "string")
        .slice(0, 12)
        .map((value) => value.slice(0, 200));
      return;
    }
    if (typeof profile[key] === "string") {
      result[key] = profile[key].slice(0, 500);
    } else if (typeof profile[key] === "number" && Number.isFinite(profile[key])) {
      result[key] = profile[key];
    }
  });
  return result;
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) return false;
  return messages.every((message) =>
    message &&
    ["user", "assistant"].includes(message.role) &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.content.length <= 2000
  );
}

async function callGemini(systemPrompt, messages) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: messages.slice(-12).map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.content }]
        })),
        generationConfig: { temperature: 0.3, maxOutputTokens: 1200 }
      }),
      signal: AbortSignal.timeout(30000)
    }
  );
  if (!response.ok) {
    const error = new Error(`Gemini HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
  if (!text) throw new Error("Réponse Gemini vide");
  return text.slice(0, 5000);
}

async function callGroq(systemPrompt, messages) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
      temperature: 0.3,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.slice(-12).map((message) => ({
          role: message.role,
          content: message.content
        }))
      ]
    }),
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) {
    const error = new Error(`Groq HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("Réponse Groq vide");
  return text.slice(0, 5000);
}

async function callOpenAICompatible(systemPrompt, messages) {
  const apiKey = process.env.AI_API_KEY;
  const apiUrl = process.env.AI_API_URL;
  if (!apiKey || !apiUrl) return null;
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.slice(-12).map((message) => ({
          role: message.role,
          content: message.content
        }))
      ]
    }),
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) {
    const error = new Error(`AI HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("Réponse IA vide");
  return text.slice(0, 5000);
}

app.post("/api/chat", async (request, response) => {
  const forwarded = request.headers["x-forwarded-for"];
  const ip = (typeof forwarded === "string" ? forwarded.split(",")[0] : "") || request.ip || "local";
  const now = Date.now();
  const entry = rateLimit.get(ip) || { count: 0, resetAt: now + 60000 };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + 60000;
  }
  entry.count += 1;
  rateLimit.set(ip, entry);
  if (entry.count > 20) {
    response.set("Retry-After", "60");
    return response.status(429).json({ error: "Trop de demandes. Réessaie dans une minute." });
  }

  const { messages, profile } = request.body || {};
  if (!validateMessages(messages)) {
    return response.status(400).json({ error: "Le message ou l'historique est invalide." });
  }

  const provider = String(process.env.LLM_PROVIDER || "mock").toLowerCase();
  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const openAiKey = process.env.AI_API_KEY;
  const openAiUrl = process.env.AI_API_URL;

  if (provider === "mock") {
    return response.json({
      error: "Mode IA non configuré.",
      demoFallback: true
    });
  }

  const pathways = readJson(pathwaysPath);
  const safe = safeProfile(profile);
  const systemPrompt = `Tu es l'assistant Takhassossi (تخصصي), un conseiller francophone, accessible en français, arabe et darija marocaine.
Tu dois comprendre le système éducatif marocain, expliquer les parcours objectivement, poser des questions de clarification et laisser l'étudiant décider.
Ne garantis jamais admission, bourses, emploi ou salaire. Signale que les conditions institutionnelles doivent être vérifiées.
Utilise uniquement le contexte fourni. Évite les données personnelles inutiles.
Pour une demande ambiguë sur les métiers ou les revenus, pose d'abord les questions de domaine, matières préférées et niveau.
Pour une demande d'école sans contexte, demande le niveau, le domaine, les notes et les contraintes géographiques.
Réponds en français sauf si l'étudiant s'adresse clairement en arabe ou en darija.

Profil étudiant autorisé:
${JSON.stringify(safe)}

Base locale de parcours:
${JSON.stringify(pathways)}

Réponds brièvement, pose une question si l'information manque, et distingue clairement les pistes possibles des décisions.`;

  try {
    const attempts = [];
    if (provider === "auto" || provider === "gemini") attempts.push(() => callGemini(systemPrompt, messages));
    if (provider === "auto" || provider === "groq") attempts.push(() => callGroq(systemPrompt, messages));
    if (provider === "auto" || provider === "openai") attempts.push(() => callOpenAICompatible(systemPrompt, messages));

    let lastError = null;
    for (const attempt of attempts) {
      try {
        const content = await attempt();
        if (content) return response.json({ message: content });
      } catch (error) {
        lastError = error;
      }
    }

    if (lastError?.status === 429) {
      return response.json({ error: "Le fournisseur IA limite les demandes. Réessaie plus tard.", demoFallback: true });
    }
    return response.json({
      error: lastError ? "Le fournisseur IA est temporairement indisponible." : "Aucun fournisseur IA configuré.",
      demoFallback: true
    });
  } catch (error) {
    const timeout = error.name === "TimeoutError";
    return response.json({
      error: timeout ? "La réponse IA a dépassé le délai." : "Impossible de joindre le fournisseur IA.",
      demoFallback: true
    });
  }
});

app.listen(port, () => {
  console.log(`Takhassossi running at http://localhost:${port}`);
});
