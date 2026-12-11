// BLACK LAGOON - SYSTEME AUDIO

const sounds = {
    music: new Audio("assets/audio/bar-music.mp3"),
    ambience: new Audio("assets/audio/bar-ambience.mp3"),
    glass: new Audio("assets/audio/glass.mp3"),
    rain: new Audio("assets/audio/rain.mp3"),
    engine: new Audio("assets/audio/engine.mp3"),
    waves: new Audio("assets/audio/waves.mp3")
};

let audioEnabled = false;

sounds.music.loop = true;
sounds.music.volume = 0.35;

sounds.ambience.loop = true;
sounds.ambience.volume = 0.25;

sounds.rain.loop = true;
sounds.rain.volume = 0.2;

sounds.engine.volume = 0.4;
sounds.waves.loop = true;
sounds.waves.volume = 0.3;
sounds.glass.volume = 0.5;

// Activer ou couper les sons
function toggleAudio() {
    audioEnabled = !audioEnabled;

    const button = document.getElementById("audio-button");

    if (audioEnabled) {
        sounds.music.play().catch(() => {});
        sounds.ambience.play().catch(() => {});

        if (button) button.textContent = "🔊 SON ACTIVÉ";
    } else {
        Object.values(sounds).forEach(sound => sound.pause());

        if (button) button.textContent = "🔇 SON COUPÉ";
    }
}

// Jouer un effet sonore
function playSound(name) {
    if (!audioEnabled || !sounds[name]) return;

    sounds[name].currentTime = 0;
    sounds[name].play().catch(() => {});
}

// Ouvrir la recherche du morceau de Travis Scott
function openTravisScott() {
    window.open(
        "https://open.spotify.com/search/Travis%20Scott%20Burn%20This%20Shit%20Down",
        "_blank"
    );
}

window.toggleAudio = toggleAudio;
window.playSound = playSound;
window.openTravisScott = openTravisScott;



