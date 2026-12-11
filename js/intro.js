// INTRO BLACK LAGOON

function startIntro() {
    const intro = document.getElementById("intro-screen");

    if (intro) {
        intro.classList.add("active");

        setTimeout(() => {
            intro.classList.remove("active");
        }, 4000);
    }
}

window.startIntro = startIntro;
