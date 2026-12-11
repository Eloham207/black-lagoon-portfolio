// AMBIANCE DU BAR

function startBarAmbience() {
    if (typeof playSound === "function") {
        playSound("ambience");
        playSound("rain");
    }
}

window.startBarAmbience = startBarAmbience;
