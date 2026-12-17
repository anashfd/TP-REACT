import CarteAtelier from "./componenets/CarteAtelier";
import Entete from "./componenets/Entete";
import PiedDePage from "./componenets/PiedDePage";
import { ateliers } from "./data/ateliers";
export default function App(){
  return(
    <>
      <header>
        <Entete />
      </header>

      <main>
        <CarteAtelier titre={ateliers[0].titre} niveau={ateliers[0].niveau} places={ateliers[0].places}/>
        <CarteAtelier titre={ateliers[1].titre} niveau={ateliers[1].niveau} places={ateliers[1].places}/>
      </main>

      <footer>
        <PiedDePage />
      </footer>
    </>
  );
}