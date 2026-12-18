import { Link } from "react-router-dom";
export default function CarteAtelier({ style, id, titre, niveau, placesRestantes, OnInscrire, disabled,intervenant }) {
  return (
    <article style={style}>
      <h4>{titre}</h4>
      <p>{niveau}</p>
      <p>{placesRestantes === 0 ? "Complet" : `${placesRestantes} places libres`}</p>
      {placesRestantes === 1 && <p>Derniere place</p>}
      <p>Intervenant : {intervenant}</p>
      <button onClick={() => OnInscrire(id)} disabled={disabled}>S'inscrire</button><br />
      <Link to={`/ateliers/${id}`}>Voir la fiche</Link>
    </article>
  );
}