export default function CarteAtelier({id,titre,niveau,places,OnInscrire,disabled}){
    return(
    <>
    <article key={id}>
        <h4>{titre}</h4>
        <p>{niveau}</p>
        <p>{places}</p>
        <button onClick={()=>OnInscrire(id)} disabled={disabled}>S'inscrire</button>
    </article>
    </>
    );
}