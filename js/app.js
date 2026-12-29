const app = document.getElementById("app");

const icons = {
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M20 15a3 3 0 0 1-3 3H9l-5 3v-3a3 3 0 0 1-2-3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3Z"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>'
};

function readProfile() {
  try {
    return JSON.parse(localStorage.getItem("tawjih-profile")) || {};
  } catch (_) {
    return {};
  }
}

function saveProfile(profile) {
  localStorage.setItem("tawjih-profile", JSON.stringify(profile));
}

function getProfileCompletion(profile) {
  const fields = [
    profile.level,
    profile.branch,
    profile.city,
    profile.mathematics,
    profile.physics,
    profile.lifeSciences,
    profile.languages,
    profile.favoriteSubject,
    profile.interests,
    profile.learningStyle,
    profile.workStyle,
    profile.priority,
    profile.studyLocation,
    profile.ambitions
  ];
  const filled = fields.filter((value) =>
    Array.isArray(value) ? value.length > 0 : value !== undefined && value !== null && String(value).trim() !== ""
  ).length;
  return Math.round((filled / fields.length) * 100);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function getReports() {
  try {
    const reports = JSON.parse(localStorage.getItem("tawjih-review-reports")) || [];
    return Array.isArray(reports) ? reports : [];
  } catch (_) {
    return [];
  }
}

function saveReports(reports) {
  localStorage.setItem("tawjih-review-reports", JSON.stringify(reports));
}

function getHiddenTestimonials() {
  try {
    const hidden = JSON.parse(localStorage.getItem("tawjih-hidden-testimonials")) || [];
    return Array.isArray(hidden) ? hidden : [];
  } catch (_) {
    return [];
  }
}

function saveHiddenTestimonials(hidden) {
  localStorage.setItem("tawjih-hidden-testimonials", JSON.stringify(hidden));
}

function pageHeader(title, subtitle) {
  return `
    <div class="page-header">
      <div><h1>${title}</h1><p>${subtitle}</p></div>
      <div class="date-pill">${icons.calendar}<span>29 Décembre 2026</span></div>
    </div>`;
}

function renderDashboard() {
  const completion = getProfileCompletion(readProfile());
  app.innerHTML = `
    ${pageHeader("Bonjour, bienvenue sur Takhassossi !", "« Votre avenir commence par le bon choix. »")}
    <div class="dashboard-grid">
      <section class="card profile-card" aria-labelledby="profile-title">
        <div class="profile-copy">
          <span class="eyebrow">Ton profil</span>
          <h2 id="profile-title">Complète ton profil</h2>
          <p>Plus ton profil est complet, plus nos recommandations seront pertinentes.</p>
          <button class="primary-button" type="button" data-route="profile">Compléter mon profil ${icons.arrow}</button>
          <button class="secondary-button dashboard-pdf-button" id="dashboardPdfExport" type="button">Télécharger mon rapport PDF</button>
        </div>
        <div class="profile-visual" aria-label="Profil complété à ${completion}%">
          <div class="profile-ring" style="background:conic-gradient(var(--primary) 0 ${completion}%,#E6EDF7 ${completion}% 100%)"><strong>${completion}%<small>complété</small></strong></div>
          <div class="profile-badge">A+</div>
        </div>
      </section>

      <section class="card action-card" aria-labelledby="action-title">
        <div class="next-label"><span></span> Prochaine étape</div>
        <h2 id="action-title">Découvre tes intérêts</h2>
        <p>Réponds à quelques questions rapides pour affiner tes recommandations.</p>
        <div class="action-footer">
          <div class="avatars" aria-label="Étudiants actifs">
            <span class="mini-avatar">KA</span><span class="mini-avatar">IM</span><span class="mini-avatar">SO</span>
          </div>
          <button class="round-arrow" type="button" data-route="orientation" aria-label="Commencer">${icons.arrow}</button>
        </div>
      </section>

      <section class="card pathways-card wide-card" aria-labelledby="pathways-title">
        <div class="card-header"><h2 id="pathways-title">Filières suggérées</h2><button class="text-button" type="button" data-route="majors">Voir tout</button></div>
        <div class="pathway-list">
          <button class="pathway-item" type="button" data-route="majors" style="border-width:1px;border-style:solid;text-align:left;background:#fff">
            <span class="pathway-icon">AI</span><span><strong>Intelligence Artificielle</strong><span>Ingénierie & Technologie</span></span>
          </button>
          <button class="pathway-item" type="button" data-route="majors" style="border-width:1px;border-style:solid;text-align:left;background:#fff">
            <span class="pathway-icon">EC</span><span><strong>Économie & Gestion</strong><span>Commerce & Management</span></span>
          </button>
          <button class="pathway-item" type="button" data-route="majors" style="border-width:1px;border-style:solid;text-align:left;background:#fff">
            <span class="pathway-icon">AR</span><span><strong>Architecture</strong><span>Arts & Construction</span></span>
          </button>
        </div>
      </section>
    </div>

    <div class="bottom-grid">
      <section class="card reviews-card" aria-labelledby="reviews-title">
        <div class="card-header"><h2 id="reviews-title">Avis récents</h2><button class="text-button" type="button" data-route="reviews">Voir tout</button></div>
        <div class="review-list">
          <div class="review-row"><div class="review-avatar">NO</div><div><strong>Nora O.</strong><div class="stars">★★★★★</div><p>Une filière exigeante, mais très enrichissante.</p></div></div>
          <div class="review-row"><div class="review-avatar">AM</div><div><strong>Adam M.</strong><div class="stars">★★★★☆</div><p>Les stages m'ont ouvert beaucoup de portes.</p></div></div>
        </div>
      </section>

      <section class="card progress-card" aria-labelledby="progress-title">
        <div class="card-header"><h2 id="progress-title">Progression</h2><button class="text-button" type="button" data-route="roadmap">Détails</button></div>
        <div class="progress-ring-wrap">
          <div class="progress-ring"><strong>64%</strong></div>
          <div class="progress-copy"><strong>Exploration</strong><span>4 étapes complétées<br>sur 6 étapes</span></div>
        </div>
        <div class="progress-bars"><i class="done"></i><i class="done"></i><i class="done"></i><i class="done"></i><i></i><i></i></div>
      </section>

      <section class="card chat-card" aria-labelledby="chat-title">
        <div class="chat-icon">${icons.chat}</div>
        <h2 id="chat-title">Pose une question à Takhassossi</h2>
        <p>Notre assistant est là pour t'aider à faire le bon choix.</p>
        <button class="primary-button" type="button" data-route="orientation">Discuter ${icons.arrow}</button>
      </section>
    </div>`;
  document.getElementById("dashboardPdfExport")?.addEventListener("click", exportOrientationPdf);
}

function renderProfile() {
  const stored = readProfile();
  let profile = {
    name: "",
    level: "",
    branch: "",
    city: "",
    mathematics: "",
    physics: "",
    lifeSciences: "",
    computerScience: "",
    languages: "",
    favoriteSubject: "",
    interests: [],
    learningStyle: "",
    workStyle: "",
    priority: "",
    studyLocation: "",
    ambitions: "",
    completed: false,
    ...stored
  };
  if (!Array.isArray(profile.interests)) {
    profile.interests = typeof profile.interests === "string" && profile.interests
      ? profile.interests.split(",").map((interest) => interest.trim()).filter(Boolean)
      : [];
  }
  let currentStep = 0;
  const savedStep = Number(localStorage.getItem("tawjih-profile-step"));
  if (Number.isInteger(savedStep) && savedStep >= 0 && savedStep < 5) currentStep = savedStep;

  const levels = [
    "3ème collège", "Tronc commun", "1ère Bac", "2ème Bac",
    "Bac obtenu", "Étudiant universitaire"
  ];
  const interests = [
    "Technologie et informatique", "Mathématiques et sciences",
    "Médecine et santé", "Commerce et économie", "Arts et design",
    "Sciences sociales", "Ingénierie", "Environnement"
  ];

  app.innerHTML = `
    ${pageHeader("My Profile", "Construis ton profil pour recevoir des orientations adaptées.")}
    <div class="profiling-layout">
      <aside class="card profile-progress-card">
        <div class="profile-photo" id="profileInitial">Y</div>
        <h2 id="profileDisplayName">${escapeHtml(profile.name) || "Mon profil"}</h2>
        <p id="profileDisplayCity">${escapeHtml(profile.city) || "Ville non renseignée"} · Étudiant(e)</p>
        <div class="profile-completeness">
          <div><span>Complétude</span><span id="completionValue">${getProfileCompletion(profile)}%</span></div>
          <div class="linear-progress"><span id="completionBar" style="width:${getProfileCompletion(profile)}%"></span></div>
        </div>
        <button class="secondary-button" id="restartProfile" type="button">Recommencer le questionnaire</button>
      </aside>

      <section class="card questionnaire-card">
        <div class="questionnaire-header">
          <div>
            <span class="eyebrow" id="stepEyebrow">Étape 1 sur 5</span>
            <h2 id="stepTitle">Informations personnelles</h2>
          </div>
          <span class="step-count" id="stepCount">1 / 5</span>
        </div>
        <div class="step-progress" aria-label="Progression du questionnaire">
          <span id="stepProgressBar"></span>
        </div>
        <form id="profileQuestionnaire" novalidate>
          <div id="questionnaireSteps"></div>
          <div class="questionnaire-actions">
            <button class="secondary-button" id="previousStep" type="button">Précédent</button>
            <button class="primary-button" id="nextStep" type="submit">Continuer ${icons.arrow}</button>
          </div>
        </form>
      </section>
    </div>`;

  const stepsContainer = document.getElementById("questionnaireSteps");
  const form = document.getElementById("profileQuestionnaire");
  const previousButton = document.getElementById("previousStep");
  const nextButton = document.getElementById("nextStep");

  function updateProfileFromForm() {
    const data = new FormData(form);
    if (form.elements.namedItem("name")) profile.name = data.get("name")?.trim() || "";
    if (form.elements.namedItem("level")) profile.level = data.get("level") || "";
    if (form.elements.namedItem("branch")) profile.branch = data.get("branch")?.trim() || "";
    if (form.elements.namedItem("city")) profile.city = data.get("city") || "";
    ["mathematics", "physics", "lifeSciences", "computerScience", "languages"].forEach((field) => {
      if (form.elements.namedItem(field)) profile[field] = data.get(field) || "";
    });
    if (form.elements.namedItem("favoriteSubject")) profile.favoriteSubject = data.get("favoriteSubject") || "";
    if (form.elements.namedItem("interests")) profile.interests = data.getAll("interests");
    if (form.elements.namedItem("learningStyle")) profile.learningStyle = data.get("learningStyle") || "";
    if (form.elements.namedItem("workStyle")) profile.workStyle = data.get("workStyle") || "";
    if (form.elements.namedItem("priority")) profile.priority = data.get("priority") || "";
    if (form.elements.namedItem("studyLocation")) profile.studyLocation = data.get("studyLocation") || "";
    if (form.elements.namedItem("ambitions")) profile.ambitions = data.get("ambitions")?.trim() || "";
  }

  function persistProgress() {
    updateProfileFromForm();
    saveProfile(profile);
    localStorage.setItem("tawjih-profile-step", String(currentStep));
    const completion = getProfileCompletion(profile);
    document.getElementById("completionValue").textContent = `${completion}%`;
    document.getElementById("completionBar").style.width = `${completion}%`;
    const displayName = profile.name || "Mon profil";
    document.getElementById("profileDisplayName").textContent = displayName;
    document.getElementById("profileDisplayCity").textContent = `${profile.city || "Ville non renseignée"} · Étudiant(e)`;
    document.getElementById("profileInitial").textContent = displayName.charAt(0).toUpperCase();
  }

  function validateStep() {
    updateProfileFromForm();
    let valid = true;
    let message = "";
    if (currentStep === 0) {
      valid = Boolean(profile.level && profile.branch && profile.city);
      message = "Sélectionne ton niveau, ta branche et ta ville.";
    } else if (currentStep === 1) {
      const grades = ["mathematics", "physics", "lifeSciences", "computerScience", "languages"];
      valid = grades.every((field) => {
        if (!profile[field]) return true;
        const grade = Number(profile[field]);
        return Number.isFinite(grade) && grade >= 0 && grade <= 20;
      });
      message = "Les notes doivent être comprises entre 0 et 20.";
    } else if (currentStep === 2) {
      valid = profile.interests.length > 0;
      message = "Sélectionne au moins un centre d'intérêt.";
    } else if (currentStep === 3) {
      valid = Boolean(profile.learningStyle && profile.workStyle && profile.priority && profile.studyLocation);
      message = "Réponds à toutes les préférences.";
    } else if (currentStep === 4) {
      valid = Boolean(profile.ambitions);
      message = "Décris brièvement tes ambitions.";
    }
    if (!valid) {
      let error = document.getElementById("formError");
      if (!error) {
        error = document.createElement("div");
        error.id = "formError";
        error.className = "form-error";
        error.setAttribute("role", "alert");
        document.querySelector(".questionnaire-actions").before(error);
      }
      error.textContent = message;
    }
    return valid;
  }

  function renderStep() {
    const titles = [
      "Informations personnelles",
      "Résultats académiques",
      "Tes centres d'intérêt",
      "Tes préférences",
      "Tes ambitions"
    ];
    document.getElementById("stepEyebrow").textContent = `Étape ${currentStep + 1} sur 5`;
    document.getElementById("stepTitle").textContent = titles[currentStep];
    document.getElementById("stepCount").textContent = `${currentStep + 1} / 5`;
    document.getElementById("stepProgressBar").style.width = `${((currentStep + 1) / 5) * 100}%`;
    previousButton.style.visibility = currentStep === 0 ? "hidden" : "visible";
    previousButton.textContent = "Précédent";
    nextButton.innerHTML = currentStep === 4 ? `Voir mon profil ${icons.arrow}` : `Continuer ${icons.arrow}`;

    const gradeField = (name, label) => `
      <div class="form-field">
        <label for="${name}">${label} <span>(/20)</span></label>
        <input id="${name}" name="${name}" type="number" min="0" max="20" step="0.5"
          placeholder="Facultatif" value="${escapeHtml(profile[name])}">
      </div>`;

    if (currentStep === 0) {
      stepsContainer.innerHTML = `
        <div class="form-grid">
          <div class="form-field"><label for="name">Nom de l'étudiant <span>(facultatif)</span></label><input id="name" name="name" type="text" maxlength="80" placeholder="Ex. Yasmine Alaoui" value="${escapeHtml(profile.name)}"></div>
          <div class="form-field"><label for="level">Niveau actuel <span>*</span></label><select id="level" name="level" required><option value="">Sélectionner</option>${levels.map((level) => `<option ${profile.level === level ? "selected" : ""}>${level}</option>`).join("")}</select></div>
          <div class="form-field"><label for="branch">Branche académique actuelle <span>*</span></label><input id="branch" name="branch" type="text" required placeholder="Ex. Sciences Mathématiques A" value="${escapeHtml(profile.branch)}"></div>
          <div class="form-field"><label for="city">Ville au Maroc <span>*</span></label><input id="city" name="city" type="text" required placeholder="Ex. Casablanca" value="${escapeHtml(profile.city)}"></div>
        </div>`;
    } else if (currentStep === 1) {
      stepsContainer.innerHTML = `
        <p class="step-description">Indique les notes disponibles. Tu peux laisser les matières que tu ne suis pas.</p>
        <div class="form-grid">
          ${gradeField("mathematics", "Mathématiques")}
          ${gradeField("physics", "Physique-Chimie")}
          ${gradeField("lifeSciences", "Sciences de la Vie et de la Terre")}
          ${gradeField("computerScience", "Informatique")}
          ${gradeField("languages", "Langues")}
        </div>
        <div class="form-field favorite-subject-field">
          <label for="favoriteSubject">Matière préférée <span>(facultatif)</span></label>
          <select id="favoriteSubject" name="favoriteSubject">
            <option value="">Sélectionner une matière</option>
            ${["Mathématiques", "Physique-Chimie", "Sciences de la Vie et de la Terre", "Informatique", "Langues"].map((subject) =>
              `<option ${profile.favoriteSubject === subject ? "selected" : ""}>${subject}</option>`
            ).join("")}
          </select>
        </div>`;
    } else if (currentStep === 2) {
      stepsContainer.innerHTML = `
        <p class="step-description">Sélectionne une ou plusieurs options.</p>
        <div class="choice-grid">
          ${interests.map((interest) => `<label class="choice-card"><input type="checkbox" name="interests" value="${escapeHtml(interest)}" ${profile.interests.includes(interest) ? "checked" : ""}><span class="choice-check"></span><span>${interest}</span></label>`).join("")}
        </div>`;
    } else if (currentStep === 3) {
      stepsContainer.innerHTML = `
        <div class="form-grid preference-grid">
          <fieldset class="preference-field"><legend>Ton type d'apprentissage <span>*</span></legend>
            ${["Théorique", "Pratique", "Un équilibre des deux"].map((value) => `<label class="radio-choice"><input type="radio" name="learningStyle" value="${value}" ${profile.learningStyle === value ? "checked" : ""}><span>${value}</span></label>`).join("")}
          </fieldset>
          <fieldset class="preference-field"><legend>Ton mode de travail <span>*</span></legend>
            ${["Indépendant", "En équipe", "Les deux"].map((value) => `<label class="radio-choice"><input type="radio" name="workStyle" value="${value}" ${profile.workStyle === value ? "checked" : ""}><span>${value}</span></label>`).join("")}
          </fieldset>
          <div class="form-field"><label for="priority">Ce qui compte le plus <span>*</span></label><select id="priority" name="priority" required><option value="">Sélectionner</option>${["Salaire", "Stabilité professionnelle", "Passion", "Innovation", "Opportunités internationales"].map((value) => `<option ${profile.priority === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
          <div class="form-field"><label for="studyLocation">Lieu d'études futur préféré <span>*</span></label><select id="studyLocation" name="studyLocation" required><option value="">Sélectionner</option>${["Maroc", "Europe", "Amérique du Nord", "Gulf / Moyen-Orient", "Peu importe"].map((value) => `<option ${profile.studyLocation === value ? "selected" : ""}>${value}</option>`).join("")}</select></div>
        </div>`;
    } else {
      stepsContainer.innerHTML = `
        <div class="form-field ambition-field">
          <label for="ambitions">Décris ton ambition professionnelle <span>*</span></label>
          <textarea id="ambitions" name="ambitions" rows="7" maxlength="600" placeholder="Exemple : J'aimerais créer des solutions technologiques utiles pour améliorer les services publics..." required>${escapeHtml(profile.ambitions)}</textarea>
          <span class="character-count"><span id="ambitionCount">${profile.ambitions.length}</span>/600</span>
        </div>`;
      document.getElementById("ambitions").addEventListener("input", (event) => {
        document.getElementById("ambitionCount").textContent = event.target.value.length;
      });
    }

    document.getElementById("formError")?.remove();
  }

  function showProfileSummary() {
    profile.completed = true;
    persistProgress();
    saveProfile(profile);
    localStorage.setItem("tawjih-profile-step", "4");
    const gradeRows = [
      ["Mathématiques", profile.mathematics],
      ["Physique-Chimie", profile.physics],
      ["SVT", profile.lifeSciences],
      ["Informatique", profile.computerScience],
      ["Langues", profile.languages]
    ].filter(([, grade]) => grade !== "").map(([label, grade]) => `<div class="summary-grade"><span>${label}</span><strong>${escapeHtml(grade)} / 20</strong></div>`).join("");

    stepsContainer.innerHTML = `
      <div class="profile-summary-view">
        <div class="summary-success">${icons.chat}<span>Profil complété à ${getProfileCompletion(profile)}%</span></div>
        <div class="summary-grid">
          <div><span>Niveau</span><strong>${escapeHtml(profile.level)}</strong></div>
          <div><span>Branche</span><strong>${escapeHtml(profile.branch)}</strong></div>
          <div><span>Ville</span><strong>${escapeHtml(profile.city)}</strong></div>
          <div><span>Études préférées</span><strong>${escapeHtml(profile.studyLocation)}</strong></div>
        </div>
        ${gradeRows ? `<div class="summary-grades">${gradeRows}</div>` : ""}
        <div class="summary-section"><span>Centres d'intérêt</span><div class="tags">${profile.interests.map((interest) => `<span class="tag">${escapeHtml(interest)}</span>`).join("")}</div></div>
        <div class="summary-section"><span>Préférences</span><p>${escapeHtml(profile.learningStyle)} · ${escapeHtml(profile.workStyle)} · ${escapeHtml(profile.priority)}</p></div>
        <div class="summary-section"><span>Ambition</span><p>${escapeHtml(profile.ambitions)}</p></div>
      </div>`;
    document.getElementById("stepEyebrow").textContent = "Profil terminé";
    document.getElementById("stepTitle").textContent = "Résumé de mon profil";
    document.getElementById("stepCount").textContent = "Complété";
    document.getElementById("stepProgressBar").style.width = "100%";
    previousButton.style.visibility = "visible";
    previousButton.textContent = "Modifier";
    if (!document.getElementById("exportProfilePdf")) {
      const exportButton = document.createElement("button");
      exportButton.id = "exportProfilePdf";
      exportButton.type = "button";
      exportButton.className = "secondary-button";
      exportButton.textContent = "Télécharger le PDF";
      exportButton.addEventListener("click", exportOrientationPdf);
      nextButton.before(exportButton);
    }
    nextButton.innerHTML = `Découvrir mes orientations ${icons.arrow}`;
    nextButton.type = "button";
    nextButton.onclick = () => window.Navigation.navigate("majors");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    persistProgress();
    if (!validateStep()) return;
    if (currentStep < 4) {
      currentStep += 1;
      persistProgress();
      renderStep();
    } else {
      showProfileSummary();
    }
  });

  previousButton.addEventListener("click", () => {
    if (profile.completed && currentStep === 4) {
      profile.completed = false;
      saveProfile(profile);
      nextButton.type = "submit";
      nextButton.onclick = null;
      renderStep();
      return;
    }
    persistProgress();
    if (currentStep > 0) {
      currentStep -= 1;
      persistProgress();
      renderStep();
    }
  });

  document.getElementById("restartProfile").addEventListener("click", () => {
    profile = {
      name: "", level: "", branch: "", city: "", mathematics: "", physics: "",
      lifeSciences: "", computerScience: "", languages: "", favoriteSubject: "", interests: [],
      learningStyle: "", workStyle: "", priority: "", studyLocation: "",
      ambitions: "", completed: false
    };
    currentStep = 0;
    saveProfile(profile);
    localStorage.setItem("tawjih-profile-step", "0");
    nextButton.type = "submit";
    nextButton.onclick = null;
    previousButton.textContent = "Précédent";
    renderProfile();
  });

  if (profile.completed) {
    showProfileSummary();
  } else {
    renderStep();
  }
}

function renderOrientation() {
  let history = [];
  try {
    history = JSON.parse(localStorage.getItem("tawjih-chat-history")) || [];
  } catch (_) {
    history = [];
  }
  if (!Array.isArray(history)) history = [];
  history = history
    .filter((item) =>
      item &&
      (item.role === "user" || item.role === "assistant") &&
      typeof item.content === "string" &&
      item.content.trim().length > 0
    )
    .slice(-30);

  let mode = localStorage.getItem("tawjih-chat-mode") || "demo";
  app.innerHTML = `
    ${pageHeader("AI Orientation", "Discute avec Takhassossi pour explorer tes possibilités.")}
    <section class="card chat-layout">
      <div class="chat-main">
        <header class="chat-header">
          <div class="ai-avatar">AI</div>
          <div class="chat-person"><strong>Assistant تخصصي</strong><span>● Mode <b id="chatModeLabel">${mode === "ai" ? "IA" : "démo"}</b></span></div>
          <div class="chat-header-actions">
            <button class="mode-button" id="modeToggle" type="button">${mode === "ai" ? "Passer en démo" : "Passer en IA"}</button>
            <button class="clear-chat-button" id="clearChat" type="button">Effacer</button>
          </div>
        </header>
        <div class="chat-messages" id="chatMessages" aria-live="polite"></div>
        <form class="chat-input" id="chatForm">
          <label class="sr-only" for="chatMessage">Votre message</label>
          <input id="chatMessage" placeholder="Pose ta question..." autocomplete="off" maxlength="2000">
          <button class="chat-send" type="submit" aria-label="Envoyer">${icons.send}</button>
        </form>
      </div>
      <aside class="chat-aside"><h3>Questions suggérées</h3>
        <button class="suggestion" type="button">J'aime les mathématiques et l'informatique. Quelles filières me correspondent ?</button>
        <button class="suggestion" type="button">Quels débouchés pour la science des données ?</button>
        <button class="suggestion" type="button">Je veux faire un truc bien payé.</button>
        <button class="suggestion" type="button">Quelle école je dois choisir ?</button>
      </aside>
    </section>`;

  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatMessage");
  const messages = document.getElementById("chatMessages");
  let pathwaysCache = [];

  fetch("data/pathways.json")
    .then((response) => response.ok ? response.json() : [])
    .then((pathways) => { pathwaysCache = pathways; })
    .catch(() => { pathwaysCache = []; });

  function saveHistory() {
    history = history
      .filter((item) =>
        item &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0
      )
      .slice(-30);
    localStorage.setItem("tawjih-chat-history", JSON.stringify(history));
  }

  function appendMessage(role, content) {
    if (typeof content !== "string" || !content.trim()) return;
    const message = { role, content };
    history.push(message);
    renderMessage(role, content);
    saveHistory();
  }

  function renderMessage(role, content) {
    const element = document.createElement("div");
    element.className = `message ${role === "user" ? "user" : "bot"}`;
    element.textContent = content;
    messages.appendChild(element);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const element = document.createElement("div");
    element.id = "typingIndicator";
    element.className = "typing-indicator";
    element.setAttribute("aria-label", "L'assistant Takhassossi rédige une réponse");
    element.innerHTML = "<span></span><span></span><span></span>";
    messages.appendChild(element);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideTyping() {
    document.getElementById("typingIndicator")?.remove();
  }

  function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function demoReply(text) {
    const query = normalize(text);
    const profile = readProfile();
    const level = profile.level || "niveau scolaire non renseigné";
    const branch = profile.branch || "branche non renseignée";
    const city = profile.city || "ville non renseignée";

    if (/bien paye|bien payé|argent|salaire/.test(query)) {
      return "Un salaire élevé dépend surtout des compétences, du parcours choisi et du marché. Avant de te recommander une filière, clarifions tes préférences :\n\n1. Préfères-tu les sciences, l'informatique, le commerce ou autre chose ?\n2. Quelles sont tes matières préférées ?\n3. Quel est ton niveau scolaire actuel ?\n\nJe ne pourrai pas garantir un salaire précis, mais je peux comparer plusieurs possibilités réalistes.";
    }

    if (/quelle ecole|quel école|institut|universite|faculte|où étudier|ou etudier/.test(query)) {
      const missing = [];
      if (!profile.level) missing.push("ton niveau scolaire");
      if (!profile.interests?.length && !profile.branch) missing.push("ton domaine préféré");
      if (!profile.mathematics && !profile.physics && !profile.lifeSciences && !profile.computerScience) missing.push("tes principales notes");
      missing.push("ta ville ou tes contraintes géographiques");
      return `Le choix d'une école doit dépendre de ton parcours, pas seulement de la réputation. J'ai besoin de préciser : ${missing.join(", ")}. Ainsi, je pourrai distinguer les types d'établissements possibles au Maroc sans garantir une admission.`;
    }

    if (/math|informatique|data|intelligence artificielle|ia/.test(query)) {
      const preferredNames = ["Sciences Mathématiques", "Informatique", "Génie informatique", "Data Science et Intelligence Artificielle"];
      const matches = (pathwaysCache.length ? pathwaysCache : [])
        .filter((pathway) => preferredNames.includes(pathway.name))
        .slice(0, 3);
      const names = matches.map((item) => item.name);
      const strengths = [];
      if (Number(profile.mathematics) >= 12) strengths.push(`mathématiques à ${profile.mathematics}/20`);
      if (Number(profile.computerScience) >= 12) strengths.push(`informatique à ${profile.computerScience}/20`);
      if (profile.ambitions) strengths.push("ton ambition déjà indiquée");
      const strengthText = strengths.length ? `Ton profil montre notamment : ${strengths.join(", ")}.` : `Selon ton message, les mathématiques et l'informatique semblent être tes centres d'intérêt.`;
      return `${strengthText}\n\nPistes à explorer : ${names.length ? names.join(", ") : "Sciences Mathématiques, Informatique, Génie informatique ou Data Science et Intelligence Artificielle"}.\n\nPourquoi elles peuvent correspondre : elles utilisent la logique, le calcul, la programmation et la résolution de problèmes.\n\nPoints de vigilance : ces parcours demandent une pratique régulière et une base solide en mathématiques. Le score de compatibilité est seulement une aide illustrative, pas une prédiction d'admission ou d'emploi.\n\nTu préfères davantage les études théoriques, pratiques ou les deux ?`;
    }

    if (/darija|dariya|ا.*تخصص|شكون/.test(query)) {
      return "Mmeemkan : n9der n3awnk tfham fiyini fin ghadi dir l'orientation. Par exemple, 3tini mathématiques, physique, informatique, niveau scolaire, ou domaine li kayjibek. Ma tmchi bchouma.";
    }

    if (/science|economie|commerce|gestion|médecine|santé|environment|ingénierie/.test(query)) {
      return `Je peux t'aider à comparer les options. Ton profil actuel indique : niveau ${level}, branche ${branch}, ville ${city}. Pour rester objectif, il faut préciser tes matières préférées et les points que tu veux privilégier : stabilité, passion, innovation ou études internationales.`;
    }

    return `Je peux te guider dans l'orientation, mais j'ai besoin d'une précision. Dis-moi : quel niveau suis-tu (Bac, 1ère/2ème Bac, université) ? Quel domaine t'intéresse ? Et quelles matières sont tes préférées ?\n\nTon profil enregistré indique actuellement : ${level}, ${branch}, ${city}.`;
  }

  async function aiReply(text) {
    try {
      const profile = safeProfileForChat(readProfile());
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 35000);
      let response;
      try {
        response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            profile,
            messages: history.slice(-12).map((item) => ({ role: item.role, content: item.content }))
          }),
          signal: controller.signal
        });
      } finally {
        clearTimeout(timeout);
      }
      const data = await response.json();
      if (data.demoFallback) return demoReply(text);
      if (!response.ok) {
        throw new Error(data.error || "Erreur du service IA.");
      }
      return typeof data.message === "string" && data.message.trim()
        ? data.message
        : demoReply(text);
    } catch (error) {
      return `${error.message}\n\nRéponse de secours en mode démonstration : ${demoReply(text)}`;
    }
  }

  function safeProfileForChat(profile) {
    const allowed = [
      "level", "branch", "city", "mathematics", "physics", "lifeSciences",
      "computerScience", "languages", "favoriteSubject", "interests",
      "learningStyle", "workStyle", "priority", "studyLocation", "ambitions"
    ];
    const safe = {};
    allowed.forEach((key) => {
      if (profile[key] !== undefined && profile[key] !== null && profile[key] !== "") safe[key] = profile[key];
    });
    return safe;
  }

  async function send(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage("user", clean);
    input.value = "";
    showTyping();
    const reply = mode === "ai" ? await aiReply(clean) : demoReply(clean);
    hideTyping();
    appendMessage("assistant", reply);
  }

  history.forEach((item) => {
    if (item.role === "user" || item.role === "assistant") renderMessage(item.role, item.content);
  });
  if (!history.length) {
    appendMessage("assistant", "Bonjour ! Je suis l'assistant Takhassossi. Parlons de ton niveau, de tes matières préférées et de ce que tu aimerais faire plus tard.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    send(input.value);
  });
  document.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => send(button.textContent));
  });
  document.getElementById("clearChat").addEventListener("click", () => {
    history = [];
    localStorage.removeItem("tawjih-chat-history");
    messages.innerHTML = "";
    appendMessage("assistant", "Conversation effacée. Comment puis-je t'aider aujourd'hui ?");
  });
  document.getElementById("modeToggle").addEventListener("click", (event) => {
    mode = mode === "demo" ? "ai" : "demo";
    localStorage.setItem("tawjih-chat-mode", mode);
    document.getElementById("chatModeLabel").textContent = mode === "ai" ? "IA" : "démo";
    event.currentTarget.textContent = mode === "ai" ? "Passer en démo" : "Passer en IA";
  });
}

async function loadLocalJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Impossible de charger ${path}`);
  return response.json();
}

async function exportOrientationPdf() {
  const profile = readProfile();
  const pathways = await loadLocalJson("data/pathways.json");
  const recommendations = window.TakhassossiRecommendations.recommend(profile, pathways);
  const jsPdf = window.jspdf?.jsPDF;

  if (!jsPdf) {
    window.alert("Le module PDF n'est pas disponible hors connexion. Utilise l'impression du navigateur pour créer un PDF.");
    window.print();
    return;
  }

  const pdf = new jsPdf({ orientation: "portrait", unit: "mm", format: "a4" });
  const margin = 16;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (height) => {
    if (y + height > 280) {
      pdf.addPage();
      y = 18;
    }
  };
  const writeLines = (text, options = {}) => {
    const fontSize = options.size || 10;
    const lineHeight = options.lineHeight || 5.2;
    pdf.setFont("helvetica", options.style || "normal");
    pdf.setFontSize(fontSize);
    const lines = pdf.splitTextToSize(String(text), options.width || contentWidth);
    ensureSpace(lines.length * lineHeight);
    pdf.text(lines, margin, y, { lineHeightFactor: 1.25 });
    y += lines.length * lineHeight;
  };

  pdf.setFillColor(2, 40, 108);
  pdf.roundedRect(margin, 12, contentWidth, 25, 4, 4, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  pdf.text("Takhassossi | تخصصي", margin + 6, 26);
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");
  pdf.text("Votre avenir commence par le bon choix.", margin + 6, 32);
  y = 48;

  pdf.setTextColor(41, 36, 58);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(14);
  pdf.text("Profil de l'etudiant", margin, y);
  y += 7;
  writeLines([
    `Nom : ${profile.name || "Non renseigne"}`,
    `Niveau : ${profile.level || "Non renseigne"}`,
    `Branche : ${profile.branch || "Non renseignee"}`,
    `Ville : ${profile.city || "Non renseignee"}`
  ].join("\n"));
  y += 2;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text("Interets academiques", margin, y);
  y += 6;
  writeLines(profile.interests?.length ? profile.interests.join(", ") : "Aucun interet renseigne");
  y += 2;

  const gradeLabels = [
    ["Mathematiques", profile.mathematics],
    ["Physique-Chimie", profile.physics],
    ["SVT", profile.lifeSciences],
    ["Informatique", profile.computerScience],
    ["Langues", profile.languages]
  ].filter(([, grade]) => grade !== undefined && grade !== "");
  if (gradeLabels.length) {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("Notes disponibles", margin, y);
    y += 6;
    writeLines(gradeLabels.map(([label, grade]) => `${label} : ${grade}/20`).join("  |  "));
    y += 2;
  }

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text("Preferences", margin, y);
  y += 6;
  writeLines([
    `Apprentissage : ${profile.learningStyle || "Non renseigne"}`,
    `Mode de travail : ${profile.workStyle || "Non renseigne"}`,
    `Priorite : ${profile.priority || "Non renseignee"}`,
    `Lieu d'etudes : ${profile.studyLocation || "Non renseigne"}`
  ].join("\n"));
  y += 4;

  if (profile.ambitions) {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("Ambition", margin, y);
    y += 6;
    writeLines(profile.ambitions);
    y += 4;
  }

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(14);
  pdf.text("Trois parcours suggeres", margin, y);
  y += 8;

  recommendations.forEach((item, index) => {
    ensureSpace(48);
    pdf.setFillColor(244, 247, 252);
    pdf.roundedRect(margin, y - 4, contentWidth, 46, 3, 3, "F");
    pdf.setTextColor(2, 40, 108);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text(`${index + 1}. ${item.pathway.name} - compatibilite ${item.score}%`, margin + 4, y + 3);
    y += 10;
    pdf.setTextColor(41, 36, 58);
    writeLines(`Explication : ${item.reasons.slice(0, 2).join(" ")}`, { size: 9, width: contentWidth - 8 });
    writeLines(`Avantages : ${item.pathway.advantages.slice(0, 2).join(", ")}`, { size: 9, width: contentWidth - 8 });
    writeLines(`Defis : ${item.challenges.slice(0, 2).join(", ")}`, { size: 9, width: contentWidth - 8 });
    y += 7;
  });

  ensureSpace(45);
  pdf.setFillColor(255, 248, 239);
  pdf.roundedRect(margin, y - 4, contentWidth, 42, 3, 3, "F");
  pdf.setTextColor(41, 36, 58);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.text("Prochaines etapes", margin + 4, y + 3);
  y += 9;
  writeLines([
    "1. Comparer les programmes et les etablissements possibles.",
    "2. Verifier directement les conditions d'admission.",
    "3. Echanger avec un professeur, conseiller d'orientation ou ancien etudiant.",
    "4. Constituer un projet realiste avec plusieurs options."
  ].join("\n"), { size: 9, width: contentWidth - 8 });

  ensureSpace(25);
  pdf.setDrawColor(220, 214, 234);
  pdf.line(margin, y + 2, pageWidth - margin, y + 2);
  y += 7;
  writeLines(
    "Avertissement : les scores et recommandations sont indicatifs. Ils ne remplacent pas les conseils officiels d'orientation, et ne garantissent ni admission ni emploi.",
    { size: 8, lineHeight: 4.2 }
  );

  const blob = pdf.output("blob");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Takhassossi-synthese-orientation.pdf";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function openPathwayDetails(pathway) {
  if (!pathway) return;
  const existing = document.getElementById("pathwayModal");
  existing?.remove();
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" id="pathwayModal" role="dialog" aria-modal="true" aria-labelledby="pathwayModalTitle">
      <article class="card pathway-modal">
        <button class="modal-close" type="button" aria-label="Fermer">×</button>
        <span class="eyebrow">${escapeHtml(pathway.domain)}</span>
        <h2 id="pathwayModalTitle">${escapeHtml(pathway.name)}</h2>
        <p class="modal-description">${escapeHtml(pathway.description)}</p>
        <div class="modal-detail-grid">
          <section><h3>Niveau</h3><p>${escapeHtml(pathway.level)}</p></section>
          <section><h3>Prérequis</h3><p>${pathway.prerequisites.map(escapeHtml).join(", ")}</p></section>
          <section><h3>Matières principales</h3><p>${pathway.subjects.map(escapeHtml).join(", ")}</p></section>
          <section><h3>Compétences</h3><p>${pathway.skills.map(escapeHtml).join(", ")}</p></section>
          <section><h3>Débouchés</h3><p>${pathway.careers.map(escapeHtml).join(", ")}</p></section>
          <section><h3>Avantages</h3><p>${pathway.advantages.map(escapeHtml).join(", ")}</p></section>
          <section><h3>Défis</h3><p>${pathway.challenges.map(escapeHtml).join(", ")}</p></section>
          <section><h3>Établissements possibles</h3><p>${pathway.institutions.map(escapeHtml).join(", ")}</p></section>
        </div>
        <p class="verification-note"><strong>À vérifier :</strong> ${escapeHtml(pathway.verification)}</p>
      </article>
    </div>`);
  const modal = document.getElementById("pathwayModal");
  modal.querySelector(".modal-close").addEventListener("click", () => modal.remove());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.remove();
  });
}

function setupComparison(pathways) {
  const selectA = document.getElementById("compareA");
  const selectB = document.getElementById("compareB");
  if (!selectA || !selectB) return;
  const options = pathways.map((pathway) => `<option value="${escapeHtml(pathway.id)}">${escapeHtml(pathway.name)}</option>`).join("");
  selectA.innerHTML = options;
  selectB.innerHTML = options;
  selectB.value = pathways[1]?.id || pathways[0]?.id || "";

  const renderComparison = () => {
    const first = pathways.find((item) => item.id === selectA.value);
    const second = pathways.find((item) => item.id === selectB.value);
    if (!first || !second) return;
    document.getElementById("comparisonResult").innerHTML = `
      <div class="comparison-table">
        ${[
          ["Niveau", first.level, second.level],
          ["Matières principales", first.subjects.join(", "), second.subjects.join(", ")],
          ["Compétences", first.skills.join(", "), second.skills.join(", ")],
          ["Débouchés", first.careers.join(", "), second.careers.join(", ")],
          ["Avantages", first.advantages.join(", "), second.advantages.join(", ")],
          ["Défis", first.challenges.join(", "), second.challenges.join(", ")]
        ].map(([label, valueA, valueB]) => `
          <div class="comparison-row"><strong>${label}</strong><span>${escapeHtml(valueA)}</span><span>${escapeHtml(valueB)}</span></div>
        `).join("")}
      </div>
      <p class="verification-note"><strong>À vérifier :</strong> Compare les admissions, durées et contenus directement auprès des établissements concernés.</p>`;
  };
  selectA.addEventListener("change", renderComparison);
  selectB.addEventListener("change", renderComparison);
  renderComparison();
}

function renderMajors() {
  app.innerHTML = `
    ${pageHeader("Explore Majors", "Découvre, compare et explore les parcours éducatifs.")}
    <div id="recommendationSection"></div>
    <div class="section-toolbar">
      <label class="sr-only" for="majorSearch">Rechercher une filière</label>
      <input class="filter-input" id="majorSearch" type="search" placeholder="Rechercher une filière...">
      <label class="sr-only" for="majorCategory">Filtrer par domaine</label>
      <select class="filter-select" id="majorCategory">
        <option value="all">Tous les domaines</option>
        <option value="Science">Science</option>
        <option value="Santé">Santé</option>
        <option value="Commerce">Commerce</option>
        <option value="Technologie">Technologie</option>
      </select>
    </div>
    <div class="majors-grid" id="majorsGrid"><div class="loading-card card">Chargement des parcours...</div></div>
    <section class="card comparison-card" id="comparisonSection">
      <div class="card-header"><h2>Comparer deux parcours</h2></div>
      <div class="comparison-controls">
        <label>Premier parcours<select id="compareA"></select></label>
        <span class="comparison-vs">VS</span>
        <label>Deuxième parcours<select id="compareB"></select></label>
      </div>
      <div id="comparisonResult"></div>
    </section>`;

  loadLocalJson("data/pathways.json").then((pathways) => {
    const profile = readProfile();
    const recommendationSection = document.getElementById("recommendationSection");
    const recommendations = window.TakhassossiRecommendations.recommend(profile, pathways);

    recommendationSection.innerHTML = `
      <section class="recommendations-section" aria-labelledby="recommendationTitle">
        <div class="card-header"><div><span class="eyebrow">Ton orientation</span><h2 id="recommendationTitle">Trois parcours recommandés</h2></div><button class="secondary-button" id="exportRecommendationsPdf" type="button">Télécharger mon rapport PDF</button></div>
        <p class="guidance-note">Les scores sont une aide illustrative basée sur tes réponses ; ils ne constituent ni une prédiction d'admission ni une évaluation scientifique validée.</p>
        <div class="recommendation-grid">
          ${recommendations.map((item, index) => {
            const careerText = item.pathway.careers.slice(0, 3).join(", ");
            return `
              <article class="card recommendation-card">
                <div class="recommendation-top">
                  <span class="recommendation-rank">0${index + 1}</span>
                  <div class="compatibility-ring" style="--score:${item.score * 3.6}deg"><strong>${item.score}%</strong></div>
                </div>
                <h3>${escapeHtml(item.pathway.name)}</h3>
                <p class="recommendation-domain">${escapeHtml(item.pathway.domain)} · ${escapeHtml(item.pathway.level)}</p>
                <div class="match-reasons">${item.reasons.slice(0, 2).map((reason) => `<span>${escapeHtml(reason)}</span>`).join("")}</div>
                <div class="recommendation-detail"><strong>Points forts</strong><p>${item.strengths.map(escapeHtml).join(" · ")}</p></div>
                <div class="recommendation-detail"><strong>Points de vigilance</strong><p>${item.challenges.slice(0, 2).map(escapeHtml).join(" · ")}</p></div>
                <p class="career-line"><strong>Débouchés :</strong> ${escapeHtml(careerText)}</p>
                ${item.alternatives.length ? `<p class="alternative-line">Alternatives : ${item.alternatives.map(escapeHtml).join(", ")}</p>` : ""}
              </article>`;
          }).join("")}
        </div>
      </section>`;
    document.getElementById("exportRecommendationsPdf")?.addEventListener("click", exportOrientationPdf);

    const grid = document.getElementById("majorsGrid");
    grid.innerHTML = pathways.map((pathway) => `
      <article class="card major-card pathway-card" data-category="${escapeHtml(pathway.domain)}" data-name="${escapeHtml(pathway.name.toLowerCase())}">
        <div class="major-card-top">
          <div class="major-symbol">${escapeHtml(pathway.name.split(" ").slice(0, 2).map((word) => word[0]).join(""))}</div>
          <button class="save-button" type="button" aria-label="Sauvegarder ${escapeHtml(pathway.name)}" title="Sauvegarder">${icons.bookmark}</button>
        </div>
        <h3>${escapeHtml(pathway.name)}</h3>
        <p>${escapeHtml(pathway.description)}</p>
        <div class="tags"><span class="tag">${escapeHtml(pathway.domain)}</span><span class="tag">${escapeHtml(pathway.level)}</span></div>
        <button class="text-button pathway-details-button" type="button" data-pathway="${escapeHtml(pathway.id)}">Voir les détails ${icons.arrow}</button>
      </article>`).join("");

    const search = document.getElementById("majorSearch");
    const category = document.getElementById("majorCategory");
    const initialSearch = localStorage.getItem("tawjih-major-search") || "";
    if (initialSearch) search.value = initialSearch;
    localStorage.removeItem("tawjih-major-search");

    const filter = () => {
      const term = search.value.toLowerCase();
      let visibleCount = 0;
      document.querySelectorAll(".major-card").forEach((card) => {
        const matchName = card.dataset.name.includes(term);
        const matchCategory = category.value === "all" || card.dataset.category === category.value;
        const visible = matchName && matchCategory;
        card.style.display = visible ? "" : "none";
        if (visible) visibleCount += 1;
      });
      let empty = document.getElementById("majorsEmpty");
      if (!visibleCount) {
        if (!empty) {
          empty = document.createElement("div");
          empty.id = "majorsEmpty";
          empty.className = "card empty-state";
          empty.textContent = "Aucun parcours ne correspond à cette recherche.";
          grid.appendChild(empty);
        }
        empty.hidden = false;
      } else if (empty) {
        empty.hidden = true;
      }
    };
    search.addEventListener("input", filter);
    category.addEventListener("change", filter);
    filter();

    document.querySelectorAll(".save-button").forEach((button) => {
      button.addEventListener("click", () => button.classList.toggle("saved"));
    });

    document.querySelectorAll(".pathway-details-button").forEach((button) => {
      button.addEventListener("click", () => openPathwayDetails(pathways.find((item) => item.id === button.dataset.pathway)));
    });

    setupComparison(pathways);
  }).catch(() => {
    document.getElementById("majorsGrid").innerHTML = '<div class="card loading-card">Les parcours locaux n’ont pas pu être chargés.</div>';
  });
}

function openReviewReportModal(reviewName, pathway) {
  document.getElementById("reviewReportModal")?.remove();
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" id="reviewReportModal" role="dialog" aria-modal="true" aria-labelledby="reportModalTitle">
      <article class="card report-modal">
        <button class="modal-close" type="button" aria-label="Fermer">×</button>
        <span class="eyebrow">Signalement</span>
        <h2 id="reportModalTitle">Signaler le témoignage de ${escapeHtml(reviewName)}</h2>
        <form id="reviewReportForm">
          <fieldset class="report-reasons">
            <legend>Pourquoi ce témoignage pose-t-il problème ?</legend>
            ${[
              "Information semble incorrecte",
              "Contenu inapproprié",
              "Témoignage suspect ou trompeur",
              "Autre"
            ].map((reason) => `<label><input type="radio" name="reason" value="${escapeHtml(reason)}" required><span>${escapeHtml(reason)}</span></label>`).join("")}
          </fieldset>
          <label class="report-details">Informations complémentaires (facultatif)<textarea id="reportDetails" maxlength="500" rows="4"></textarea></label>
          <p class="simulation-note">Mode MVP : le signalement est enregistré uniquement dans ce navigateur avec localStorage.</p>
          <button class="primary-button" type="submit">Envoyer le signalement</button>
        </form>
      </article>
    </div>`);

  const modal = document.getElementById("reviewReportModal");
  modal.querySelector(".modal-close").addEventListener("click", () => modal.remove());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.remove();
  });
  document.getElementById("reviewReportForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const reports = getReports();
    reports.unshift({
      id: `report-${Date.now()}`,
      testimonialName: reviewName,
      pathway,
      reason: data.get("reason"),
      details: document.getElementById("reportDetails").value.trim(),
      date: new Date().toISOString(),
      status: "Pending"
    });
    saveReports(reports);
    modal.remove();
  });
}

function renderModeratorDashboard() {
  const dashboard = document.getElementById("moderatorDashboard");
  if (!dashboard) return;
  const reports = getReports();
  dashboard.innerHTML = `
    <div class="moderator-header">
      <div><span class="eyebrow">Rôle simulé</span><h2>Modération des témoignages</h2></div>
      <span class="moderator-count">${reports.length} signalement${reports.length > 1 ? "s" : ""}</span>
    </div>
    ${reports.length ? `
      <div class="moderation-table">
        ${reports.map((report) => `
          <article class="moderation-row" data-report="${escapeHtml(report.id)}">
            <div class="moderation-main"><strong>${escapeHtml(report.testimonialName)}</strong><span>${escapeHtml(report.pathway)}</span></div>
            <div><span class="moderation-label">Motif</span><p>${escapeHtml(report.reason)}</p></div>
            <div><span class="moderation-label">Date</span><p>${escapeHtml(new Date(report.date).toLocaleDateString("fr-FR"))}</p></div>
            <div><span class="moderation-status status-${escapeHtml(report.status.toLowerCase())}">${escapeHtml(report.status)}</span></div>
            <div class="moderation-actions">
              <button type="button" class="moderation-action reviewed" data-action="Reviewed">Marquer vérifié</button>
              <button type="button" class="moderation-action rejected" data-action="Rejected">Rejeter</button>
              <button type="button" class="moderation-action hide" data-action="Hide">Masquer</button>
            </div>
          </article>`).join("")}
      </div>` : `<div class="moderation-empty">Aucun témoignage n'a encore été signalé.</div>`}`;

  dashboard.querySelectorAll(".moderation-action").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest(".moderation-row");
      const reportId = row.dataset.report;
      const reportsNow = getReports();
      const report = reportsNow.find((item) => item.id === reportId);
      if (!report) return;

      if (button.dataset.action === "Hide") {
        report.status = "Rejected";
        const hidden = getHiddenTestimonials();
        if (!hidden.includes(report.testimonialName)) hidden.push(report.testimonialName);
        saveHiddenTestimonials(hidden);
        document.querySelectorAll(".student-review-card").forEach((card) => {
          if (card.querySelector(".review-meta strong")?.textContent === report.testimonialName) card.remove();
        });
      } else {
        report.status = button.dataset.action;
      }
      saveReports(reportsNow);
      renderModeratorDashboard();
      document.querySelectorAll(".report-button").forEach((item) => item.blur());
    });
  });
}

function renderReviews() {
  app.innerHTML = `
    ${pageHeader("Student Reviews", "Découvre des expériences étudiantes fictives pour mieux poser tes questions.")}
    <div class="section-toolbar">
      <label class="sr-only" for="reviewFilter">Filtrer par parcours</label>
      <select class="filter-select" id="reviewFilter"><option value="all">Tous les parcours</option></select>
      <button class="secondary-button" id="moderatorToggle" type="button">Mode modérateur</button>
    </div>
    <section class="card moderator-dashboard" id="moderatorDashboard" hidden></section>
    <div class="reviews-grid" id="reviewsGrid"><div class="loading-card card">Chargement des témoignages...</div></div>`;

  loadLocalJson("data/reviews.json").then((reviews) => {
    const filter = document.getElementById("reviewFilter");
    [...new Set(reviews.map((review) => review.pathway))].forEach((pathway) => {
      filter.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(pathway)}">${escapeHtml(pathway)}</option>`);
    });

    const renderReviewCards = () => {
      const hidden = getHiddenTestimonials();
      const visible = reviews.filter((review) =>
        !hidden.includes(review.name) &&
        (filter.value === "all" || review.pathway === filter.value)
      );
      const reviewsGrid = document.getElementById("reviewsGrid");
      if (!visible.length) {
        reviewsGrid.innerHTML = '<div class="card empty-state">Aucun témoignage disponible pour ce filtre.</div>';
        return;
      }
      reviewsGrid.innerHTML = visible.map((review) => `
        <article class="card student-review-card" data-pathway="${escapeHtml(review.pathway)}">
          <span class="fiction-label">Témoignage simulé — données fictives</span>
          <div class="review-meta">
            <div class="review-avatar">${escapeHtml(review.initials)}</div>
            <div><strong>${escapeHtml(review.name)}</strong><div class="stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div></div>
          </div>
          <h3>${escapeHtml(review.pathway)}</h3>
          <p class="institution-type">${escapeHtml(review.institutionType)}</p>
          <div class="testimonial-section"><strong>Expérience</strong><p>${escapeHtml(review.experience)}</p></div>
          <div class="testimonial-section"><strong>Avantages</strong><p>${escapeHtml(review.advantages)}</p></div>
          <div class="testimonial-section"><strong>Difficultés</strong><p>${escapeHtml(review.difficulties)}</p></div>
          <div class="testimonial-advice"><strong>Conseil</strong><p>${escapeHtml(review.advice)}</p></div>
          <button class="report-button" type="button" data-review="${escapeHtml(review.name)}">Signaler ce témoignage</button>
        </article>`).join("");

      document.querySelectorAll(".report-button").forEach((button) => {
        button.addEventListener("click", () => {
          const card = button.closest(".student-review-card");
          openReviewReportModal(button.dataset.review, card.dataset.pathway);
        });
      });
    };
    filter.addEventListener("change", renderReviewCards);
    document.getElementById("moderatorToggle").addEventListener("click", (event) => {
      const dashboard = document.getElementById("moderatorDashboard");
      const willOpen = dashboard.hidden;
      dashboard.hidden = !willOpen;
      event.currentTarget.textContent = willOpen ? "Fermer la modération" : "Mode modérateur";
      if (willOpen) renderModeratorDashboard();
    });
    renderReviewCards();
  }).catch(() => {
    document.getElementById("reviewsGrid").innerHTML = '<div class="card loading-card">Les témoignages locaux n’ont pas pu être chargés.</div>';
  });
}

function renderRoadmap() {
  app.innerHTML = `
    ${pageHeader("My Roadmap", "Suivi de tes étapes vers la filière idéale.")}
    <div class="roadmap-layout">
      <section class="card timeline-card">
        <div class="card-header"><h2>Mon parcours</h2><button class="text-button" type="button">Modifier</button></div>
        <div class="timeline">
          ${[
            ["✓","Découvrir mes intérêts","Test d'orientation complété","done","Terminée"],
            ["2","Compléter mon profil","Informations personnelles complètes","done","Terminée"],
            ["3","Explorer les filières","Comparer au moins trois options","current","En cours"],
            ["4","Comparer les écoles","Évaluer les établissements disponibles","","À venir"],
            ["5","Préparer mon dossier","CV, lettres et documents nécessaires","","À venir"]
          ].map((step) => `<div class="timeline-item ${step[3]}"><div class="timeline-dot">${step[0]}</div><div class="timeline-content"><h3>${step[1]}</h3><p>${step[2]}</p><span class="status">${step[4]}</span></div></div>`).join("")}
        </div>
      </section>
      <aside class="roadmap-side">
        <section class="card roadmap-stat"><strong>64%</strong><span>du parcours complété</span><div class="linear-progress"><span style="width:64%"></span></div></section>
        <section class="card roadmap-stat"><strong>3</strong><span>filières sauvegardées</span></section>
        <button class="primary-button" type="button" data-route="orientation" style="width:100%">Demander un conseil ${icons.arrow}</button>
      </aside>
    </div>`;
}

window.renderPage = function (route) {
  const renderers = {
    dashboard: renderDashboard,
    profile: renderProfile,
    orientation: renderOrientation,
    majors: renderMajors,
    reviews: renderReviews,
    roadmap: renderRoadmap
  };
  (renderers[route] || renderDashboard)();
  document.getElementById("app").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const globalSearch = document.getElementById("globalSearch");
globalSearch?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && globalSearch.value.trim()) {
    localStorage.setItem("tawjih-major-search", globalSearch.value.trim());
    window.Navigation.navigate("majors");
  }
});

window.Navigation.navigate(window.Navigation.getRoute(), false);
