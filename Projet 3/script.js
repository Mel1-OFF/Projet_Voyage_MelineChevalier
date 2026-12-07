import {
  animate,
  stagger,
} from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

// Animer H1
animate(
  "h1",
  { x: [10, "30vw"], y: [10, "30vh"] },
  { duration: 1, delay: 0.7, repeat: Infinity, repeatType: "reverse" },
);

// Animer cartes villes

const bouton = document.querySelector("#btn-stagger");
const carteVilles = document.querySelectorAll(".villes");
const jaugeTemps = document.querySelector("#jauge-temps");

// État de l'animation
let animationActive = false;

// État initial des cartes
carteVilles.forEach((carte) => {
  carte.style.opacity = "0";
  carte.style.transform = "translateY(30px) scale(0.8)";
});

// État initial de la jauge
jaugeTemps.style.width = "0%";

// Au clic
bouton.addEventListener("click", () => {
  // Si les cartes sont cachées : apparition
  if (!animationActive) {
    animationActive = true;

    animate(
      ".villes",
      {
        opacity: [0, 1],
        y: [30, 0],
        scale: [0.8, 1],
      },
      {
        duration: 0.5,
        delay: stagger(0.5, { startDelay: 0.5, from: "first" }),
        ease: "easeOut",
      },
    );

    // La jauge avance
    animate(
      jaugeTemps,
      { width: ["0%", "100%"] },
      { duration: 3, delay: 0.5, ease: "easeInOut" },
    );
  } else {
    // Si les cartes sont visibles : disparition
    animationActive = false;

    // La jauge recule
    animate(
      jaugeTemps,
      { width: ["100%", "0%"] },
      { duration: 3, ease: "easeInOut" },
    );

    // Les cartes disparaissent dans l'ordre inverse
    animate(
      ".villes",
      {
        opacity: [1, 0],
        y: [0, 30],
        scale: [1, 0.8],
      },
      {
        duration: 0.5,
        delay: stagger(0.5, { from: "last" }),
        ease: "easeIn",
      },
    );
  }
});
