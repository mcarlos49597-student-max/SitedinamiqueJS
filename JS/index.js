const icons = document.getElementById("icons");
const navigation = document.getElementById("navigation");

if (icons && navigation) {
  icons.addEventListener("click", () => {
    navigation.classList.toggle("activation");
  });
}

/*Obligation d'entrer des élémentns dans les cases pour pouvoir valider/ Formulaire de contact*/

const formulaire = document.getElementById("formulaireDeContact");
const erreur = document.getElementById("erreur");

if (formulaire && erreur) {
  formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();

    if (nom === "" || email === "") {
      erreur.textContent = "Tous les champs sont obligatoires.";
      erreur.style.color = "red";
    } else if (!email.includes("@")) {
      erreur.textContent = "Veuillez entrer une adresse email valide.";
      erreur.style.color = "red";
    } else {
      erreur.textContent = "Formulaire soumis avec succès !";
      erreur.style.color = "green";
    }
  });
}

/*Bouton qui affiche un message specialisé au click.*/

const bouton = document.getElementById("btnWelcome");
const message = document.getElementById("message");

if (bouton && message) {
  bouton.addEventListener("submit", function (event) {
    event.preventDefault();
    const nom = document.getElementById("nom").value.trim();
    message.textContent = "Bonjour " + nom + ", bienvenue sur mon blog !";
  });
}

/*Fonctionnalité qui permet de masquer ou afficher un article en cliquand sur un bouton.*/

const bouton1 = document.querySelector("#toggle-bouton");
const article = document.querySelector("#article-01");

if (bouton1 && article) {
  bouton1.addEventListener("click", () => {
    const estMasque = article.classList.toggle("masque");

    bouton1.setAttribute("aria-expanded", String(!estMasque));
    bouton1.textContent = estMasque
      ? "Afficher l'article"
      : "Masquer l'article";
  });
}

/* Choix des articles par catégorie*/
const selectionSport = document.querySelector("#filtre-sport");
const articles = Array.from(
  document.querySelectorAll("article[data-categorie]"),
);

const carteFootball = document.querySelector(".carte-article");

if (selectionSport) {
  selectionSport.addEventListener("change", () => {
    const choixDeCategorie = selectionSport.value;

    articles.forEach((article) => {
      const doitAfficher =
        choixDeCategorie === "tous" ||
        article.dataset.categorie === choixDeCategorie;

      article.classList.toggle("masque", !doitAfficher);
    });

    /*Afficher ou masquer un article atravers un bouton*/
    if (carteFootball) {
      carteFootball.classList.toggle(
        "masque",
        choixDeCategorie !== "tous" && choixDeCategorie !== "football",
      );
    }
  });
}
