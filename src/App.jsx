import CarteAtelier from "./componenets/CarteAtelier";
import Entete from "./componenets/Entete";
import PiedDePage from "./componenets/PiedDePage";
import { ateliers } from "./data/ateliers";
import './App.css';
import { useState } from "react";

export default function App(){
  const [idSelectionne, setIdSelectionne] = useState(null);

  function selectionner(id){
      setIdSelectionne(id);
      let atelier = ateliers.find(at => at.id === id);
      if (atelier.places === 0){
        atelier.disabled = true;
      }
  }
  function Annuler(){
    setIdSelectionne(null)
  }
  return(
    <>
      <header>
        <Entete />
      </header>

      <main>
        <p>nombres d'ateliers: {ateliers.length}</p>
        <div className="cartes">
        {ateliers.map((atelier)=>(
          <CarteAtelier id={atelier.id} titre={atelier.titre} niveau={atelier.titre} places={atelier.places} OnInscrire={selectionner} disabled={atelier.id} />
        )
        )}
        </div>
        <p> id:{idSelectionne}</p>
        <button onClick={Annuler}>Annuler le choix</button>
      </main>

      <footer>
        <PiedDePage />
      </footer>
    </>
  );
}