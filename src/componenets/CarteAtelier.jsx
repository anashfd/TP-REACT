export default function CarteAtelier({style,id,titre,niveau,places,OnInscrire,disabled}){
    return(
    <>
    <article style={style} key={id}>
        <h4>{titre}</h4>
        <p>{niveau}</p>
        <p>{places === 0 ? "Complet" : `${places} places libres`}</p>
        {places === 1 && <p>Dernière place</p>}
        <button onClick={()=>OnInscrire(id)} disabled={disabled}>S'inscrire</button>
    </article>
    </>
    );
}