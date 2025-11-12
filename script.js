const inputText = document.getElementById("inputText");
const translatedText = document.getElementById("translatedText");
const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");
const speakBtn = document.getElementById("speakBtn");
const copyBtn = document.getElementById("copyBtn");
const phrases = document.querySelectorAll(".phrase");

const phraseMap = {
  "where is the bathroom?": {
    te: "బాత్రూం ఎక్కడ ఉంది?",
    hi: "बाथरूम कहाँ है?",
    fr: "Où sont les toilettes?",
    es: "¿Dónde está el baño?",
    de: "Wo ist die Toilette?"
  },
  "how much does this cost?": {
    te: "దీని ధర ఎంత?",
    hi: "इसकी कीमत कितनी है?",
    fr: "Combien ça coûte?",
    es: "¿Cuánto cuesta esto?",
    de: "Wie viel kostet das?"
  },
  "i need a doctor.": {
    te: "నాకు డాక్టర్ కావాలి.",
    hi: "मुझे डॉक्टर की ज़रूरत है.",
    fr: "J'ai besoin d'un médecin.",
    es: "Necesito un médico.",
    de: "Ich brauche einen Arzt."
  },
  "can you help me?": {
    te: "మీరు నాకు సహాయం చేస్తారా?",
    hi: "क्या आप मेरी मदद कर सकते हैं?",
    fr: "Pouvez-vous m'aider?",
    es: "¿Puedes ayudarme?",
    de: "Kannst du mir helfen?"
  },
  "i am lost.": {
    te: "నేను దారి తప్పాను.",
    hi: "मैं खो गया हूँ.",
    fr: "Je suis perdu.",
    es: "Estoy perdido.",
    de: "Ich habe mich verlaufen."
  }
};

function translateText() {
  const text = inputText.value.trim().toLowerCase();
  const to = toLang.value;

  if (!text) {
    translatedText.textContent = "—";
    return;
  }

  if (phraseMap[text] && phraseMap[text][to]) {
    translatedText.textContent = phraseMap[text][to];
  } else {
    translatedText.textContent = "[Demo only] Translation unavailable.";
  }
}

inputText.addEventListener("input", translateText);
fromLang.addEventListener("change", translateText);
toLang.addEventListener("change", translateText);

phrases.forEach(btn => {
  btn.addEventListener("click", () => {
    inputText.value = btn.textContent;
    translateText();
  });
});

speakBtn.addEventListener("click", () => {
  const text = translatedText.textContent;
  if (text && text !== "—") {
    const utter = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utter);
  }
});

copyBtn.addEventListener("click", () => {
  const text = translatedText.textContent;
  navigator.clipboard.writeText(text);
  copyBtn.textContent = "✅ Copied!";
  setTimeout(() => (copyBtn.textContent = "📋 Copy"), 1500);
});