const { validerEmail, validerLeFormulaire } = require("./validation");

describe("Tests unitaires - validerEmail", () => {
  test("adresse e-mail valide accepté", () => {
    expect(validerEmail(" contact@enaco.fr")).toBe(true);
  });

  test("refuse une adresse sans arobase", () => {
    expect(validerEmail("contactenaco.fr")).toBe(false);
  });

  test("refuse une chaine vide ou uniquement des espaces", () => {
    expect(validerEmail("   ")).toBe(false);
  });

  test("refuse une tentative de base sans arobase", () => {
    expect(validerEmail("<script>alert('xss')</script>")).toBe(false);
  });
});

describe("Tests unitaires - validerFormulaire", () => {
  test("refuse l'envoi si le nom est vide", () => {
    expect(validerLeFormulaire("  ", "test@exemple.fr")).toEqual({
      valide: false,
      message: "Tous les champs sont obligatoires.",
    });
  });

  test("refuse l'envoi si l'e-mail est invalide", () => {
    expect(validerLeFormulaire("Didier", "didier-enaco.fr")).toEqual({
      valide: false,
      message: "Veuillez entrer une adresse email valide.",
    });
  });

  test("accepte le formulaire si le nom et l'e-mail sont conformes", () => {
    expect(validerLeFormulaire("Didier", "didier@enaco.fr")).toEqual({
      valide: true,
      message: "Formulaire soumis avec succès !",
    });
  });
});
