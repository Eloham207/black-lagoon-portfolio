// INTRO BLACK LAGOON

function startIntro() {
    const intro = document.getElementById("intro-screen");

    if (!intro) return;

    intro.classList.add("active");

    setTimeout(() => {
        intro.classList.remove("active");
        goToBar();
    }, 4000);
}

window.startIntro = startIntro;
