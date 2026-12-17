import CarteAtelier from "./componenets/CarteAtelier";
import Entete from "./componenets/Entete";
import PiedDePage from "./componenets/PiedDePage";
import { ateliers } from "./data/ateliers";
import './App.css';
export default function App(){
  return(
    <>
      <header>
        <Entete />
      </header>

      <main>
        <p>nombres d'ateliers: {ateliers.length}</p>
        <div className="cartes">
        {ateliers.map((atelier)=>(
          <CarteAtelier id={atelier.id} titre={atelier.titre} niveau={atelier.titre} places={atelier.places} />
        )
        )}
        </div>
      </main>

      <footer>
        <PiedDePage />
      </footer>
    </>
  );
}