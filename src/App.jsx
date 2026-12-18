import CarteAtelier from "./componenets/CarteAtelier";
import Entete from "./componenets/Entete";
import PiedDePage from "./componenets/PiedDePage";
import FormulaireInscription from "./componenets/FormulaireInscription";
import { ateliers } from "./data/ateliers";
import "./App.css";
import { useState, useEffect } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";

export default function App() {
  const [idSelectionne, setIdSelectionne] = useState(null);
  const [search, setSearch] = useState("");
  const [dispo, setDispo] = useState(false);
  const [inscriptions, setInscriptions] = useState([]);
  const [confirmation, setConfirmation] = useState("");
  const [erreurInscription, setErreurInscription] = useState("");

  const navigate = useNavigate();

  function placesLibres(atelier) {
    const nbInscrits = inscriptions.filter((ins) => ins.atelierId === atelier.id).length;
    return atelier.places - nbInscrits;
  }

  function selectionner(id) {
    setIdSelectionne(id);
    setErreurInscription("");
    navigate(`/ateliers/${id}`);
  }

  function Annuler() {
    setIdSelectionne(null);
    setErreurInscription("");
  }

  function ajouterInscription(atelierId, { nom, email }) {
    const atelier = ateliers.find((at) => at.id === atelierId);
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
    navigate("/inscriptions");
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

  function Accueil() {
    return (
      <section>
        <h2>Accueil</h2>
        <p>Bienvenue sur Campus Ateliers.</p>
        <Link to="/ateliers">Voir le catalogue</Link>
      </section>
    );
  }

  function Catalogue() {
    return (
      <section>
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
      </section>
    );
  }

  function DetailAtelier() {
    const { id } = useParams();
    const atelier = ateliers.find((at) => at.id === id);

    if (!atelier) {
      return (
        <section>
          <p>Atelier introuvable</p>
          <Link to="/ateliers">Retour a la liste</Link>
        </section>
      );
    }

    const restant = placesLibres(atelier);

    return (
      <section>
        <h2>{atelier.titre}</h2>
        <p>Niveau : {atelier.niveau}</p>
        <p>Intervenant : {intervenants[atelier.id] || "A confirmer"}</p>
        <p>{restant === 0 ? "Complet" : `${restant} places libres`}</p>
        {restant > 0 ? (
          <FormulaireInscription
            key={id}
            atelier={atelier}
            onValider={(valeurs) => ajouterInscription(atelier.id, valeurs)}
            onAnnuler={() => {
              Annuler();
              navigate("/ateliers");
            }}
            erreurParent={erreurInscription}
          />
        ) : (
          <p>Atelier complet</p>
        )}
      </section>
    );
  }

  function MesInscriptions() {
    return (
      <section>
        <h2>Mes inscriptions</h2>
        {confirmation && <p>{confirmation}</p>}
        {inscriptions.length === 0 ? (
          <p>Aucune inscription</p>
        ) : (
          <h3>Inscriptions</h3>
        )}
        <ul>
          {inscriptions.map((ins) => (
            <li key={ins.id}>
              {ins.nom} - {ins.email} ({ins.atelierId})
            </li>
          ))}
        </ul>
      </section>
    );
  }

  function Introuvable() {
    return (
      <section>
        <h2>404 - Page introuvable</h2>
        <Link to="/">Retour a l'accueil</Link>
      </section>
    );
  }

  return (
    <>
      <header>
        <Entete />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/ateliers" element={<Catalogue />} />
          <Route path="/ateliers/:id" element={<DetailAtelier />} />
          <Route path="/inscriptions" element={<MesInscriptions />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>

      <footer>
        <PiedDePage />
      </footer>
    </>
  );
}