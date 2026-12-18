import CarteAtelier from "./componenets/CarteAtelier";
import Entete from "./componenets/Entete";
import PiedDePage from "./componenets/PiedDePage";
import FormulaireInscription from "./componenets/FormulaireInscription";
import { ateliers } from "./data/ateliers";
import "./App.css";
import { useState } from "react";
import { useEffect } from "react";

export default function App() {
  const [idSelectionne, setIdSelectionne] = useState(null);
  const [search, setSearch] = useState("");
  const [dispo, setDispo] = useState(false);
  const [inscriptions, setInscriptions] = useState([]);
  const [confirmation, setConfirmation] = useState("");
  const [erreurInscription, setErreurInscription] = useState("");

  function placesLibres(atelier) {
    const nbInscrits = inscriptions.filter((ins) => ins.atelierId === atelier.id).length;
    return atelier.places - nbInscrits;
  }

  function selectionner(id) {
    setIdSelectionne(id);
    setErreurInscription("");
  }

  function Annuler() {
    setIdSelectionne(null);
    setErreurInscription("");
  }

  function ajouterInscription({ nom, email }) {
    const atelier = ateliers.find((at) => at.id === idSelectionne);
    if (!atelier) return;

    const restant = placesLibres(atelier);
    if (restant <= 0) {
      setErreurInscription("Atelier complet");
      return;
    }

    const doublon = inscriptions.some(
      (ins) => ins.atelierId === atelier.id && ins.email.trim().toLowerCase() === email
    );
    if (doublon) {
      setErreurInscription("Ce courriel est deja inscrit a cet atelier");
      return;
    }

    const nouvelle = {
      id: crypto.randomUUID(),
      atelierId: atelier.id,
      nom,
      email,
    };

    setInscriptions([...inscriptions, nouvelle]);
    setIdSelectionne(null);
    setErreurInscription("");
    setConfirmation(`Inscription confirmee pour ${nom} (${atelier.titre})`);
  }

  const filtered = ateliers.filter((atelier) => {
    const restant = placesLibres(atelier);
    return (
      atelier.titre.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()) &&
      (!dispo || restant > 0)
    );
  });

  const atelierSelectionne = ateliers.find((at) => at.id === idSelectionne);


  const [intervenants, setIntervenants] = useState({});
  const [chargementIntervenants, setChargementIntervenants] = useState(false);
  const [erreurIntervenants, setErreurIntervenants] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setChargementIntervenants(true);
    setErreurIntervenants("");

    fetch("http://127.0.0.1:4000/intervenants", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur API");
        return res.json();
      })
      .then((data) => {
        const map = {};
        data.forEach((item) => {
          map[item.atelierId] = item.nom;
        });
        setIntervenants(map);
        setChargementIntervenants(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setErreurIntervenants("Impossible de charger les intervenants");
        setChargementIntervenants(false);
      });

    return () => controller.abort();
  }, [retryCount]);
  return (
    <>
      <header>
        <Entete />
      </header>

      <main>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
        <input type="checkbox" id="dispo" checked={dispo} onChange={(e) => setDispo(e.target.checked)} /><label htmlFor="dispo">Places disponibles uniquement</label>
        <p>nombres d'ateliers: {filtered.length}</p>

        {chargementIntervenants && <p>Chargement des intervenants...</p>}
        {erreurIntervenants && (
          <>
            <p>{erreurIntervenants}</p>
            <button onClick={() => setRetryCount((c) => c + 1)}>Reessayer</button>
          </>
        )}

        {filtered.length === 0 ? (
          <p>Aucun atelier trouve</p>
        ) : (
          <div className="cartes">
            {(search === "" && !dispo ? ateliers : filtered).map((atelier) => {
              const restant = placesLibres(atelier);
              return (
                <CarteAtelier
                  key={atelier.id}
                  style={{ border: atelier.id === idSelectionne ? "1px solid black" : "0px solid black" }}
                  id={atelier.id}
                  titre={atelier.titre}
                  niveau={atelier.niveau}
                  placesRestantes={restant}
                  OnInscrire={selectionner}
                  disabled={restant === 0}
                  intervenant={intervenants[atelier.id] || "A confirmer"}
                />
              );
            })}
          </div>
        )}

        {confirmation && <p>{confirmation}</p>}

        {atelierSelectionne && (
          <FormulaireInscription
            key={idSelectionne}
            atelier={atelierSelectionne}
            onValider={ajouterInscription}
            onAnnuler={Annuler}
            erreurParent={erreurInscription}
          />
        )}

        <h3>Inscriptions</h3>
        <ul>
          {inscriptions.map((ins) => (
            <li key={ins.id}>
              {ins.nom} - {ins.email} ({ins.atelierId})
            </li>
          ))}
        </ul>
      </main>

      <footer>
        <PiedDePage />
      </footer>
    </>
  );
}