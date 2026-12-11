const revy = document.querySelector("#revy");
const dialogue = document.querySelector("#revy-dialogue");

const animations = {
  idle: [
    "assets/revy-idle-1.png",
    "assets/revy-idle-2.png"
  ],

  drinking: [
    "assets/revy-drink-1.png",
    "assets/revy-drink-2.png",
    "assets/revy-drink-3.png",
    "assets/revy-drink-4.png"
  ],

  talking: [
    "assets/revy-talk-1.png",
    "assets/revy-talk-2.png",
    "assets/revy-talk-3.png"
  ]
};

let timer;

function playAnimation(name, speed = 180, repeat = true) {
  clearInterval(timer);

  const frames = animations[name];
  let frame = 0;

  revy.src = frames[0];

  timer = setInterval(() => {
    frame++;

    if (frame >= frames.length) {
      if (!repeat) {
        clearInterval(timer);
        playAnimation("idle", 700);
        return;
      }

      frame = 0;
    }

    revy.src = frames[frame];
  }, speed);
}

// Revy au repos
playAnimation("idle", 700);

// Revy boit son verre
function revyDrinks() {
  dialogue.textContent =
    "Revy reprend tranquillement son verre...";

  playAnimation("drinking", 220, false);
}

// Revy parle au visiteur
function revyTalks() {
  dialogue.textContent =
    "Alors, qu'est-ce que tu veux ?";

  playAnimation("talking", 180, false);
}

// Connexion avec les boutons HTML
window.revyDrinks = revyDrinks;
window.revyTalks = revyTalks;

