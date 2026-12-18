import CarteAtelier from "./componenets/CarteAtelier";
import Entete from "./componenets/Entete";
import PiedDePage from "./componenets/PiedDePage";
import { ateliers } from "./data/ateliers";
import './App.css';
import { useState } from "react";

export default function App(){
  const [idSelectionne, setIdSelectionne] = useState(null);
  const [search, setSearch] = useState("");
  const [dispo, setDispo] = useState(false);

  function selectionner(id){
      setIdSelectionne(id);
      let atelier = ateliers.find(at => at.id === id);
      if (atelier.places === 0){
        atelier.disabled = true;
      }
  }
  function Annuler(){
    setIdSelectionne(null);
  }

  const filtered = ateliers.filter((atelier) =>
    atelier.titre.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()) &&
    (!dispo || atelier.places > 0)
  );

  return(
    <>
      <header>
        <Entete />
      </header>

      <main>
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} />
        <input type="checkbox" id="dispo" checked={dispo} onChange={(e)=>setDispo(e.target.checked)} /> <label htmlFor="dispo">Places disponibles uniquement</label>
        <p>nombres d'ateliers: {filtered.length}</p>
        {filtered.length === 0 ? <p>Aucun atelier trouve</p> : (
          <div className="cartes">
          {search === "" && !dispo ? ateliers.map((atelier)=>(
            <CarteAtelier key={atelier.id} style={{ border: atelier.id === idSelectionne ? "1px solid black" : "0px solid black" }} 
            id={atelier.id} titre={atelier.titre} niveau={atelier.niveau} places={atelier.places} OnInscrire={selectionner} disabled={atelier.disabled} />
          )) : 
          filtered.map((atelier)=>(
            <CarteAtelier key={atelier.id} style={{ border: atelier.id === idSelectionne ? "1px solid black" : "0px solid black" }} 
            id={atelier.id} titre={atelier.titre} niveau={atelier.niveau} places={atelier.places} OnInscrire={selectionner} disabled={atelier.disabled} />
          ))}
          </div>
        )}
        <p> id:{idSelectionne}</p>
        <button onClick={Annuler}>Annuler le choix</button>
      </main>

      <footer>
        <PiedDePage />
      </footer>
    </>
  );
}