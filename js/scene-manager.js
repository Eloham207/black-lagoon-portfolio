// ======================================
// GESTION DES SCENES - BLACK LAGOON
// ======================================

const scenes = {
    bar: document.getElementById("bar-scene"),
    skills: document.getElementById("skills-scene"),
    journey: document.getElementById("journey-scene"),
    projects: document.getElementById("projects-scene")
};

// Changer de scène
function changeScene(sceneName) {
    const nextScene = scenes[sceneName];

    if (!nextScene) {
        console.error("Scène introuvable :", sceneName);
        return;
    }

    // Masquer toutes les scènes
    Object.values(scenes).forEach(scene => {
        if (scene) {
            scene.classList.remove("scene-enter");
            scene.style.display = "none";
        }
    });

    // Afficher la scène choisie
    nextScene.style.display = "block";

    // Lancer la transition
    requestAnimationFrame(() => {
        nextScene.classList.add("scene-enter");
    });

    console.log("Scène activée :", sceneName);
}

// Retour à l'accueil
function returnToBar() {
    changeScene("bar");
}

// Fonctions accessibles dans les autres fichiers
window.changeScene = changeScene;
window.returnToBar = returnToBar;
