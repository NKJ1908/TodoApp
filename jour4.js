const ul = document.querySelector("ul");
const tache = document.getElementById("tache");
const form = document.querySelector("form");
const priorite = document.getElementById("priorite");
const small = document.querySelector("small");
const taches = [];
const vider = document.querySelector("#vider");
const basse = document.querySelector(".basse");
const moyenne = document.querySelector(".moyenne");
const urgente = document.querySelector(".urgente");
const tous = document.querySelector(".tous");

class Tache {
  constructor(tache, priorite) {
    this.id = Date.now();
    this.tache = tache.toUpperCase();
    this.priorite = priorite;
  }
  afficher() {
    const matache = document.createElement("li");
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-trash";
    icon.style.color = "red";
    matache.innerHTML = `<strong> ${this.tache} </strong>`;
    matache.appendChild(icon);
    matache.classList.add("item");
    switch (this.priorite) {
      case "Basse":
        matache.classList.add("basse");
        break;
      case "Moyenne":
        matache.classList.add("moyenne");
        break;
      case "Urgente":
        matache.classList.add("urgente");
        break;
    }
    ul.appendChild(matache);
    icon.addEventListener("click", () => {
      if (confirm(`Voulez-vous supprimer cette tache ?`)) {
        const index = taches.findIndex((t) => t.id === this.id);
        console.log(index);

        if (index !== -1) {
          taches.splice(index, 1);
          localStorage.setItem("taches", JSON.stringify(taches));
          comptePriorite();
        }
        matache.remove();
      }
    });
  }
}
comptePriorite();
vider.addEventListener("click", () => {
  if (confirm("Voulez-vous supprimer toutes les taches ?")) {
    ul.innerHTML = "";
    taches.length = 0;
    localStorage.removeItem("taches");
    comptePriorite();
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (tache.value.trim() === "") {
    alert("Entrez une tache");
  } else {
    const t = new Tache(tache.value, priorite.value);
    taches.push(t);
    t.afficher();
    localStorage.setItem("taches", JSON.stringify(taches));
    comptePriorite();
    tache.value = "";
    priorite.value = "Basse";
  }
});
function comptePriorite() {
  const countBasse = taches.filter((t) => t.priorite === "Basse").length;
  const countMoyenne = taches.filter((t) => t.priorite === "Moyenne").length;
  const countUrgente = taches.filter((t) => t.priorite === "Urgente").length;
  const countTous = taches.length;

  basse.innerHTML = `Basse (${countBasse})`;
  moyenne.innerHTML = `Moyenne (${countMoyenne})`;
  urgente.innerHTML = `Urgente (${countUrgente})`;
  tous.innerHTML = `Tous (${countTous})`;
}
const donnees = localStorage.getItem("taches");
if (donnees) {
  const tableau = JSON.parse(donnees);
  tableau.forEach((obj) => {
    const t = new Tache(obj.tache, obj.priorite);
    t.afficher();
    taches.push(t);
  });
  comptePriorite();
}
basse.addEventListener("click", () => {
  const filtered = taches.filter((t) => t.priorite === "Basse");
  ul.innerHTML = "";
  filtered.forEach((t) => t.afficher());
});
urgente.addEventListener("click", () => {
  const filtered = taches.filter((t) => t.priorite === "Urgente");
  ul.innerHTML = "";
  filtered.forEach((t) => t.afficher());
});
moyenne.addEventListener("click", () => {
  const filtered = taches.filter((t) => t.priorite === "Moyenne");
  ul.innerHTML = "";
  filtered.forEach((t) => t.afficher());
});
tous.addEventListener("click", () => {
  ul.innerHTML = "";
  taches.forEach((t) => t.afficher());
});
