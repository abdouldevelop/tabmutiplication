// ===============================
// TAB MONSIEUR CAMARA
// SCRIPT.JS
// ===============================

// Sélecteurs HTML
const tableSelect = document.getElementById("tableSelect");
const showTableBtn = document.getElementById("showTableBtn");

const tableDisplay = document.getElementById("tableDisplay");

const questionElement = document.getElementById("question");
const answerInput = document.getElementById("answer");

const newQuestionBtn = document.getElementById("newQuestionBtn");
const checkAnswerBtn = document.getElementById("checkAnswerBtn");

const feedbackElement = document.getElementById("feedback");

const scoreElement = document.getElementById("score");
const successElement = document.getElementById("success");
const errorsElement = document.getElementById("errors");

// ===============================
// VARIABLES GLOBALES
// ===============================

let score = 0;
let success = 0;
let errors = 0;

let currentA = 0;
let currentB = 0;
let correctAnswer = 0;

// ===============================
// AFFICHER UNE TABLE
// ===============================

function afficherTable() {

    const nombre = parseInt(tableSelect.value);

    if (!nombre) {

        tableDisplay.innerHTML = `
            <div class="placeholder">
                Veuillez sélectionner une table.
            </div>
        `;

        return;
    }

    let contenu = "";

    for (let i = 1; i <= 12; i++) {

        contenu += `
            <div class="table-line">
                ${nombre} × ${i} = ${nombre * i}
            </div>
        `;
    }

    tableDisplay.innerHTML = contenu;
}

// ===============================
// GENERER UNE QUESTION
// ===============================

function nouvelleQuestion() {

    currentA = Math.floor(Math.random() * 10) + 2; // 2 à 11

    currentB = Math.floor(Math.random() * 12) + 1; // 1 à 12

    correctAnswer = currentA * currentB;

    questionElement.textContent = `${currentA} × ${currentB} = ?`;

    answerInput.value = "";

    feedbackElement.textContent = "";
    feedbackElement.className = "feedback";

    answerInput.focus();
}

// ===============================
// VERIFIER LA REPONSE
// ===============================

function verifierReponse() {

    const userAnswer = parseInt(answerInput.value);

    if (isNaN(userAnswer)) {

        feedbackElement.textContent =
            "⚠️ Veuillez saisir une réponse.";

        feedbackElement.className = "feedback error";

        return;
    }

    if (userAnswer === correctAnswer) {

        score++;
        success++;

        feedbackElement.textContent =
            "✅ Bravo ! Bonne réponse.";

        feedbackElement.className =
            "feedback success";

    } else {

        errors++;

        feedbackElement.textContent =
            `❌ Mauvaise réponse. La bonne réponse était ${correctAnswer}.`;

        feedbackElement.className =
            "feedback error";
    }

    mettreAJourStatistiques();
}

// ===============================
// METTRE A JOUR LES STATS
// ===============================

function mettreAJourStatistiques() {

    scoreElement.textContent = score;
    successElement.textContent = success;
    errorsElement.textContent = errors;
}

// ===============================
// EVENEMENTS
// ===============================

showTableBtn.addEventListener(
    "click",
    afficherTable
);

newQuestionBtn.addEventListener(
    "click",
    nouvelleQuestion
);

checkAnswerBtn.addEventListener(
    "click",
    verifierReponse
);

// Validation avec Entrée
answerInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            verifierReponse();
        }
    }
);

// Changement automatique de table
tableSelect.addEventListener(
    "change",
    afficherTable
);

// ===============================
// INITIALISATION
// ===============================

mettreAJourStatistiques();

questionElement.textContent =
    'Cliquez sur "Nouvelle Question" pour commencer.';