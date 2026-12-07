// trajet animation bus

const pisteCtrl = document.querySelector("#piste-controle");
const baliseCtrl = document.querySelector("#balise-controle");
const start = document.querySelector("#btn-start");
const stop = document.querySelector("#btn-stop");
let posCtrl = 0;
let sensCtrl = 1;
const limiteCtrl =
  pisteCtrl.getBoundingClientRect().width -
  baliseCtrl.getBoundingClientRect().width -
  16;
let tempsCtrl = null;
const vitesseCtrl = 200;
let animationId = null;

function animerCtrl(tempsActuel) {
  if (tempsCtrl == null) {
    tempsCtrl = tempsActuel;
  }

  posCtrl += ((vitesseCtrl * (tempsActuel - tempsCtrl)) / 1000) * sensCtrl;

  baliseCtrl.style.transform = `translateX(${posCtrl}px)`;

  if (posCtrl >= limiteCtrl) {
    sensCtrl = -1;
  } else if (posCtrl <= 0) {
    sensCtrl = 1;
  }
  tempsCtrl = tempsActuel;

  animationId = requestAnimationFrame(animerCtrl);
}
start.addEventListener("click", () => {
  animationId = requestAnimationFrame(animerCtrl);
});

stop.addEventListener("click", () => {
  cancelAnimationFrame(animationId);
  tempsCtrl = null;
});

// bus qui depasse carte

function animerCtrl(tempsActuel) {
  if (tempsCtrl == null) {
    tempsCtrl = tempsActuel;
  }

  posCtrl += ((vitesseCtrl * (tempsActuel - tempsCtrl)) / 1000) * sensCtrl;

  baliseCtrl.style.transform = `translateX(${posCtrl}px)`;

  verifierPassage();

  if (posCtrl >= limiteCtrl) {
    sensCtrl = -1;
  } else if (posCtrl <= 0) {
    sensCtrl = 1;
  }
  tempsCtrl = tempsActuel;

  animationId = requestAnimationFrame(animerCtrl);
}

// carte qui apparait quand le bus roule

const galerie = document.querySelector(".galerie");
const carteLondres = document.querySelector(".destination");
let carteAjoutee = false;

// Créer la carte suivante
function creerCarte() {
  const carte = document.createElement("section");
  carte.classList.add("destination", "destination--nouvelle");

  const image = document.createElement("img");
  image.src = "images/londre%20bigben.jpg";
  image.alt = "Big Ben";

  const titre = document.createElement("h2");
  titre.textContent = "Big Ben";

  const ville = document.createElement("p");
  ville.textContent = "Londres";

  carte.append(image, titre, ville);

  return carte;
}

// Ajouter la carte quand le bus a dépassé la carte de Londres (une seule fois)
function verifierPassage() {
  if (
    carteAjoutee == false &&
    posCtrl > carteLondres.getBoundingClientRect().width
  ) {
    galerie.append(creerCarte());
    carteAjoutee = true;
  }
}
