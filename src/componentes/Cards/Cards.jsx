import "./Cards.css";

function Card({nome, preco, img}){
    return(
        <div className="card">
            <h2 className="titulo">{nome}</h2>
            <p>Preço: R$ {preco.toFixed(2)}</p>
            <img src={img} alt={nome} />
        </div>
    )
}

export default Card