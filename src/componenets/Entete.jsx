import logo from '../assets/react.svg'
import { NavLink } from "react-router-dom";

export default function Entete(){
    return(
    <>  
        <h1><span><img src={logo} alt="logo campus" width={50} /></span>Campus Ateliers</h1>
        <h3>Ateliers proposes</h3>
        <nav>
            <NavLink to="/">Accueil</NavLink>{" | "}
            <NavLink to="/ateliers">Catalogue</NavLink>{" | "}
            <NavLink to="/inscriptions">Mes inscriptions</NavLink>
        </nav>
    </>
    );
}
