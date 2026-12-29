(function () {
  const interestMap = {
    "Technologie et informatique": ["Technologie", "Informatique"],
    "Mathématiques et sciences": ["Science", "Technologie"],
    "Médecine et santé": ["Santé"],
    "Commerce et économie": ["Commerce"],
    "Arts et design": ["Arts"],
    "Sciences sociales": ["Commerce", "Santé"],
    "Ingénierie": ["Science", "Technologie"],
    "Environnement": ["Science", "Santé"]
  };

  const subjectMap = {
    mathematics: ["Sciences Mathématiques", "Sciences Physiques", "Génie informatique", "Data Science et Intelligence Artificielle"],
    physics: ["Sciences Physiques", "Sciences et Technologies Électriques / Mécaniques", "Génie informatique"],
    lifeSciences: ["Sciences de la Vie et de la Terre", "Médecine"],
    computerScience: ["Informatique", "Génie informatique", "Data Science et Intelligence Artificielle"],
    languages: ["Gestion et Commerce", "Sciences Économiques"]
  };

  function gradeValue(profile, field) {
    const value = Number(profile[field]);
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  function recommend(profile, pathways) {
    const interests = Array.isArray(profile.interests) ? profile.interests : [];
    const favoriteMap = {
      "Mathématiques": "mathematics",
      "Physique-Chimie": "physics",
      "Sciences de la Vie et de la Terre": "lifeSciences",
      "Informatique": "computerScience",
      "Langues": "languages"
    };
    const ranked = pathways.map((pathway) => {
      let score = 35;
      const reasons = [];
      const strengths = [];
      let challenges = [...pathway.challenges];

      interests.forEach((interest) => {
        if ((interestMap[interest] || []).includes(pathway.domain)) {
          score += 7;
          reasons.push(`Correspond à ton intérêt pour « ${interest} ».`);
        }
      });

      const favoriteField = favoriteMap[profile.favoriteSubject];
      if (favoriteField) {
        const favoriteMatches = subjectMap[favoriteField] || [];
        if (favoriteMatches.includes(pathway.name)) {
          score += 12;
          reasons.push(`Ta matière préférée, ${profile.favoriteSubject}, est directement utile.`);
        }
      }

      Object.entries(subjectMap).forEach(([field, names]) => {
        if (!names.includes(pathway.name)) return;
        const grade = gradeValue(profile, field);
        if (grade !== null) {
          if (grade >= 12) {
            score += Math.min(12, Math.round((grade - 10) * 1.2));
            const subjectLabels = {
              mathematics: "Mathématiques",
              physics: "Physique-Chimie",
              lifeSciences: "SVT",
              computerScience: "Informatique",
              languages: "Langues"
            };
            strengths.push(`${subjectLabels[field] || field} : ${grade}/20`);
          } else if (grade < 10) {
            challenges.push(`Ton niveau déclaré en ${field === "lifeSciences" ? "SVT" : field} (${grade}/20) peut demander un renforcement.`);
          }
        }
      });

      if (profile.learningStyle === "Pratique" && pathway.skills.some((skill) => /travail|pratique|montage|maintenance/i.test(skill))) score += 6;
      if (profile.learningStyle === "Théorique" && pathway.skills.some((skill) => /raisonnement|analyse|modélisation|rigueur/i.test(skill))) score += 6;
      if (profile.workStyle === "En équipe" && pathway.skills.includes("Travail en équipe")) score += 5;
      if (profile.ambitions) {
        const words = profile.ambitions.toLowerCase();
        const haystack = `${pathway.description} ${pathway.careers.join(" ")}`.toLowerCase();
        const matches = ["technologie", "informatique", "santé", "commerce", "gestion", "science", "innovation", "données", "ia", "ingénieur", "entreprendre"]
          .filter((word) => words.includes(word) && haystack.includes(word));
        if (matches.length) {
          score += Math.min(10, matches.length * 4);
          reasons.push("Ton ambition mentionne des axes présents dans ce parcours.");
        }
      }

      score = Math.max(20, Math.min(96, score));
      if (reasons.length === 0) reasons.push("Ce parcours reste une piste à explorer selon tes informations disponibles.");
      const alternatives = pathways
        .filter((item) => item.id !== pathway.id && item.domain === pathway.domain)
        .slice(0, 2)
        .map((item) => item.name);

      return {
        pathway,
        score,
        reasons,
        strengths: strengths.length ? strengths : ["Une exploration complémentaire peut préciser tes points forts."],
        challenges: [...new Set(challenges)].slice(0, 3),
        alternatives
      };
    });

    return ranked.sort((a, b) => b.score - a.score).slice(0, 3);
  }

  window.TakhassossiRecommendations = { recommend };
})();
