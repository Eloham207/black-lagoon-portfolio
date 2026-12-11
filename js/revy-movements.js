// ==================================
// MOUVEMENTS DE REVY
// BLACK LAGOON PORTFOLIO
// ==================================

const revyCharacter = document.getElementById("revy");

// Clignement des yeux
function revyBlink() {
    if (!revyCharacter) return;

    revyCharacter.classList.add("revy-blink");

    setTimeout(() => {
        revyCharacter.classList.remove("revy-blink");
    }, 180);
}

// Mouvement de la tête
function revyHeadMove() {
    if (!revyCharacter) return;

    revyCharacter.classList.add("revy-head-move");

    setTimeout(() => {
        revyCharacter.classList.remove("revy-head-move");
    }, 900);
}

// Expression sérieuse
function revySerious() {
    if (!revyCharacter) return;
    revyCharacter.classList.add("revy-serious");
}

// Expression normale
function revyNormal() {
    if (!revyCharacter) return;

    revyCharacter.classList.remove("revy-serious");
}

// Clignements automatiques
setInterval(revyBlink, 3500);

// Mouvements automatiques de la tête
setInterval(revyHeadMove, 6000);

// Fonctions accessibles depuis les autres fichiers
window.revyBlink = revyBlink;
window.revyHeadMove = revyHeadMove;
window.revySerious = revySerious;
window.revyNormal = revyNormal;
