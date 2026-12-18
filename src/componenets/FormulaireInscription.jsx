import { useEffect, useState } from "react";
import Chrono from "./Chrono";

export default function FormulaireInscription({ atelier, onValider, onAnnuler, erreurParent }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [confirme, setConfirme] = useState(false);
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    const ancienTitre = document.title;
    document.title = `Inscription - ${atelier.titre}`;

    return () => {
      document.title = ancienTitre;
    };
  }, [atelier.id, atelier.titre]);

  function handleSubmit(e) {
    e.preventDefault();

    const nomClean = nom.trim();
    const emailClean = email.trim().toLowerCase();
    const nouvellesErreurs = {};

    if (nomClean.length < 2) {
      nouvellesErreurs.nom = "Nom obligatoire (2 caracteres min)";
    }
    if (!emailClean || !emailClean.includes("@")) {
      nouvellesErreurs.email = "Courriel invalide";
    }
    if (!confirme) {
      nouvellesErreurs.confirme = "Confirmation obligatoire";
    }

    setErreurs(nouvellesErreurs);
    if (Object.keys(nouvellesErreurs).length > 0) return;

    onValider({ nom: nomClean, email: emailClean });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3>Inscription : {atelier.titre}</h3>
      <Chrono />

      <table>
        <tbody>
          <tr>
            <td><label htmlFor="nom">Nom</label></td>
            <td>
              <input id="nom" type="text" value={nom} onChange={(e) => setNom(e.target.value)} />
              {erreurs.nom && <p>{erreurs.nom}</p>}
            </td>
          </tr>
          <tr>
            <td><label htmlFor="email">Courriel</label></td>
            <td>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              {erreurs.email && <p>{erreurs.email}</p>}
            </td>
          </tr>
          <tr>
            <td><label htmlFor="confirme">Je confirme ma participation</label></td>
            <td>
              <input id="confirme" type="checkbox" checked={confirme} onChange={(e) => setConfirme(e.target.checked)} />
              {erreurs.confirme && <p>{erreurs.confirme}</p>}
            </td>
          </tr>
        </tbody>
      </table>

      {erreurParent && <p>{erreurParent}</p>}

      <button type="submit">Valider</button>
      <button type="button" onClick={onAnnuler}>Annuler le choix</button>
    </form>
  );
}