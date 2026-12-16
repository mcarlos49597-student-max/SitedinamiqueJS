/**
 * Vérification du champ de saisie + @
 * @param {string} email - Adresse e-mail saisie par les utilisateurs.
 * @returns {boolean} true si le format est respecté, ou false si ce n'est pas le cas.
 */
function validerEmail(email) {
  if (typeof email !== "string") {
    return false;
  }
  const emailClean = email.trim();
  return emailClean !== "" && emailClean.includes("@");
}

/**
 * Validation des champs du formulaire par le nom et l'e-mail.
 * @param {string} nom - saisi de nom ou prénom
 * @param {string} email - saisie de l'e-mail.
 * @returns {{valide: boolean, message: string }} résultat
 */

function validerLeFormulaire(nom, email) {
  const nomClean = typeof nom === "string" ? nom.trim() : "";
  const emailClean = typeof email === "string" ? email.trim() : "";

  if (nomClean === "" || emailClean === "") {
    return {
      valide: false,
      message: "Tous les champs sont obligatoires.",
    };
  }

  if (!validerEmail(emailClean)) {
    return {
      valide: false,
      message: "Veuillez entrer une adresse email valide.",
    };
  }

  return {
    valide: true,
    message: "Formulaire soumis avec succès !",
  };
}

module.exports = {
  validerEmail,
  validerLeFormulaire,
};
