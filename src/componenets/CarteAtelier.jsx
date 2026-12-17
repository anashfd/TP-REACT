export default function CarteAtelier({id,titre,niveau,places,OnInscrire}){
    return(
    <>
    <article key={id}>
        <h4>{titre}</h4>
        <p>{niveau}</p>
        <p>{places}</p>
        <button onClick={OnInscrire}>S'inscrire</button>
    </article>
    </>
    );
}