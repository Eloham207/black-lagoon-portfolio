// ==============================
// YELLOW FLAG — AUDIO SYSTEM
// ==============================

let audioEnabled = false;

const barSounds = {
    music: new Audio("assets/audio/bar-music.mp3"),
    glass: new Audio("assets/audio/glass.mp3"),
    ambience: new Audio("assets/audio/bar-ambience.mp3")
};

barSounds.music.loop = true;
barSounds.music.volume = 0.25;

barSounds.ambience.loop = true;
barSounds.ambience.volume = 0.15;

barSounds.glass.volume = 0.5;

// Activer ou couper le son
function toggleAudio() {
    audioEnabled = !audioEnabled;

    if (audioEnabled) {
        barSounds.music.play().catch(() => {});
        barSounds.ambience.play().catch(() => {});
    } else {
        Object.values(barSounds).forEach(sound => {
            sound.pause();
        });
    }

    const button = document.getElementById("audio-button");

    if (button) {
        button.textContent = audioEnabled
            ? "🔊 SON ACTIVÉ"
            : "🔇 SON COUPÉ";
    }
}

// Bruit du verre
function playGlassSound() {
    if (!audioEnabled) return;

    barSounds.glass.currentTime = 0;
    barSounds.glass.play().catch(() => {});
}

// Rendre les fonctions accessibles
window.toggleAudio = toggleAudio;
window.playGlassSound = playGlassSound;
