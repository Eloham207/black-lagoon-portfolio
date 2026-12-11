// ==================================
// BLACK LAGOON - DIALOGUES DE REVY
// ==================================

const dialogues = [
    "T'es nouveau à Roanapur ?",
    "Ici, personne ne te fera de cadeau.",
    "Alors, qu'est-ce que tu viens faire ici ?",
    "Bienvenue au Yellow Flag."
];

let dialogueIndex = 0;

function nextDialogue() {
    const text = document.getElementById("dialogue-text");

    if (!text) return;

    text.style.opacity = "0";

    setTimeout(() => {
        dialogueIndex++;

        if (dialogueIndex >= dialogues.length) {
            dialogueIndex = 0;
        }

        text.textContent = dialogues[dialogueIndex];
        text.style.opacity = "1";
    }, 400);
}

window.nextDialogue = nextDialogue;
