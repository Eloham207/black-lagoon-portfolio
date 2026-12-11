// ==============================
// BLACK LAGOON — CHARACTER SYSTEM
// ==============================

const character = document.getElementById("revy");

let currentMood = "normal";

function setRevyMood(mood) {
    if (!character) return;

    currentMood = mood;
    character.dataset.mood = mood;
}

function revyIdle() {
    if (!character) return;

    character.classList.remove("talking", "drinking");
    character.classList.add("idle");
}

function revyTalking() {
    if (!character) return;

    character.classList.remove("idle", "drinking");
    character.classList.add("talking");
}

function revyDrinkingAnimation() {
    if (!character) return;

    character.classList.remove("idle", "talking");
    character.classList.add("drinking");
}

// Expressions
function revyHappy() {
    setRevyMood("happy");
}

function revyAngry() {
    setRevyMood("angry");
}

function revySerious() {
    setRevyMood("serious");
}

// Initialisation
window.addEventListener("load", () => {
    revyIdle();
});

// Fonctions accessibles
window.revyIdle = revyIdle;
window.revyTalking = revyTalking;
window.revyDrinkingAnimation = revyDrinkingAnimation;
window.revyHappy = revyHappy;
window.revyAngry = revyAngry;
window.revySerious = revySerious;
