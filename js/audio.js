// BLACK LAGOON - SYSTEME AUDIO

const sounds = {
    music: new Audio("assets/audio/bar-music.mp3"),
    ambience: new Audio("assets/audio/bar-ambience.mp3"),
    rain: new Audio("assets/audio/rain.mp3"),
    glass: new Audio("assets/audio/glass.mp3"),
    engine: new Audio("assets/audio/engine.mp3"),
    waves: new Audio("assets/audio/waves.mp3")
};

let audioEnabled = false;

sounds.music.loop = true;
sounds.music.volume = 0.30;
sounds.ambience.loop = true;
sounds.ambience.volume = 0.20;
sounds.rain.loop = true;
sounds.rain.volume = 0.15;

// Bouton des sons du bar
function toggleAudio() {
    audioEnabled = !audioEnabled;
    const button = document.getElementById("audio-button");

    if (audioEnabled) {
        sounds.music.play().catch(() => {});
        sounds.ambience.play().catch(() => {});
        sounds.rain.play().catch(() => {});
        if (button) button.textContent = "🔊 SON ACTIVÉ";
    } else {
        Object.values(sounds).forEach(sound => sound.pause());
        if (button) button.textContent = "🔇 SON COUPÉ";
    }
}

// Effets sonores
function playSound(name) {
    if (!audioEnabled || !sounds[name]) return;
    sounds[name].currentTime = 0;
    sounds[name].play().catch(() => {});
}

// Musique Travis Scott sur Spotify
function playTravisScott() {
    window.open(
        "https://open.spotify.com/artist/0Y5tJX1MQlPlqiwlOH1tJY",
        "_blank"
    );
}

window.toggleAudio = toggleAudio;
window.playSound = playSound;
window.playTravisScott = playTravisScott;


Le ven. 11 déc. 2026, 18:48, Camaële <jeanfils999087@gmail.com> a écrit :
https://pixabay.com/sound-effects/search/boat-engine/?utm_source=chatgpt.com
 




