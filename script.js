// Halo de lumière qui suit la souris
const halo = document.createElement("section");
halo.classList.add("halo");
document.body.append(halo);

document.addEventListener("mousemove", (evenement) => {
  halo.style.left = `${evenement.clientX}px`;
  halo.style.top = `${evenement.clientY}px`;
});

// Bouton ampoule : allumer / éteindre le halo
const boutonHalo = document.querySelector("#btn-halo");

boutonHalo.addEventListener("click", () => {
  halo.classList.toggle("halo--eteint");
  boutonHalo.classList.toggle("btn-halo--eteint");
});
