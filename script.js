// Numéro WhatsApp configuré (indicatif pays sans +, RDC = 243)
const WHATSAPP_NUMBER = "243973057625";

const rounds = [
  {
    palette: "rv",
    left: {
      label: "Rouge",
      css: "btn-red",
      question: "Aimes-tu le chat ?",
      options: ["Oui", "Non", "Ça dépend"]
    },
    right: {
      label: "Vert",
      css: "btn-green",
      question: "Détestes-tu l’école ?",
      options: ["Vrai", "Faux", "Un peu des deux"]
    }
  },
  {
    palette: "bj",
    left: {
      label: "Bleu",
      css: "btn-blue",
      question: "Es-tu amoureuse en ce moment ?",
      options: ["Oui", "Non", "Mystère…"]
    },
    right: {
      label: "Jaune",
      css: "btn-yellow",
      question: "Tu penses souvent à quelqu’un avant de dormir ?",
      options: ["Vrai", "Faux", "Ça dépend des jours"]
    }
  },
  {
    palette: "rv",
    left: {
      label: "Rouge",
      css: "btn-red",
      question: "Tu pourrais avouer que tu as déjà espionné le profil de quelqu’un 10 fois de suite ?",
      options: ["Vrai", "Faux"]
    },
    right: {
      label: "Vert",
      css: "btn-green",
      question: "Si un garçon calme et mystérieux te sourit dans la foule, tu le remarques ?",
      options: ["Oui", "Non", "Ça dépend du sourire"]
    }
  },
  {
    palette: "bj",
    left: {
      label: "Bleu",
      css: "btn-blue",
      question: "Tu réponds toujours honnêtement à un jeu comme celui-ci ?",
      options: ["Vrai", "Faux", "J’essaie"]
    },
    right: {
      label: "Jaune",
      css: "btn-yellow",
      question: "Tu préfères qu’on te fasse rire ou qu’on te surprenne ?",
      options: ["Qu’on me fasse rire", "Qu’on me surprenne", "Les deux"]
    }
  },
  {
    palette: "rv",
    left: {
      label: "Rouge",
      css: "btn-red",
      question: "Est-ce que la personne qui t’a envoyé ce lien t’intrigue un peu ?",
      options: ["Oui", "Non", "Peut-être bien…"]
    },
    right: {
      label: "Vert",
      css: "btn-green",
      question: "Si je te dis que je connais un secret sur toi, tu me crois ?",
      options: ["Vrai", "Faux", "Prouve-le"]
    }
  }
];

let currentRound = 0;
let selectedCard = null;
let userAnswers = [];

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const progressFill = document.getElementById("progress-fill");
const stepBadge = document.getElementById("step-badge");
const promptText = document.getElementById("prompt-text");
const colorChoices = document.getElementById("color-choices");
const answerChoices = document.getElementById("answer-choices");
const summaryList = document.getElementById("summary-list");

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("restart-btn").addEventListener("click", startGame);
document.getElementById("send-whatsapp-btn").addEventListener("click", sendViaWhatsApp);

function startGame() {
  currentRound = 0;
  selectedCard = null;
  userAnswers = [];
  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  showColorStep();
}

function showColorStep() {
  const round = rounds[currentRound];
  const progress = (currentRound / rounds.length) * 100;
  progressFill.style.width = `${progress}%`;
  stepBadge.textContent = `Manche ${currentRound + 1} / ${rounds.length}`;
  promptText.textContent = "Choisis une couleur pour révéler ta question :";

  colorChoices.innerHTML = "";
  colorChoices.classList.remove("hidden");
  answerChoices.classList.add("hidden");

  [round.left, round.right].forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = choice.css;
    btn.textContent = choice.label;
    btn.addEventListener("click", () => revealQuestion(choice));
    colorChoices.appendChild(btn);
  });
}

function revealQuestion(choice) {
  selectedCard = choice;
  promptText.textContent = choice.question;
  colorChoices.classList.add("hidden");
  answerChoices.innerHTML = "";
  answerChoices.classList.remove("hidden");

  choice.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "btn-answer";
    btn.textContent = option;
    btn.addEventListener("click", () => saveAnswer(option));
    answerChoices.appendChild(btn);
  });
}

function saveAnswer(answer) {
  userAnswers.push({
    color: selectedCard.label,
    question: selectedCard.question,
    answer
  });

  currentRound++;
  if (currentRound < rounds.length) {
    showColorStep();
  } else {
    showEndScreen();
  }
}

function showEndScreen() {
  progressFill.style.width = "100%";
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");

  localStorage.setItem("reponses_grace", JSON.stringify(userAnswers));

  summaryList.innerHTML = "";
  userAnswers.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "summary-item";
    div.innerHTML = `
      <div class="summary-q">${i + 1}. [${item.color}] ${item.question}</div>
      <div class="summary-a">Réponse : ${item.answer}</div>
    `;
    summaryList.appendChild(div);
  });
}

function sendViaWhatsApp() {
  let message = "Bonne Année 2027 ! Voici mes réponses au jeu :\n\n";
  userAnswers.forEach((item, i) => {
    message += `${i + 1}. (${item.color}) ${item.question}\n→ ${item.answer}\n\n`;
  });

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
