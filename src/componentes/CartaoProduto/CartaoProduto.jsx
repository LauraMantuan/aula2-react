import "./CartaoProduto.css"
import Cards from "../Cards/Cards";


const CartaoProduto = ({ nome, preco, img }) => {
  return (
    <div className="cartao-produto">
     <div className="cards">
            
            <Cards nome="Terço São Carlo Acutis" preco={25.00} img="carlo.jpg" />
            <Cards nome="Terço Santa Rita de Cássia" preco={27.50} img="rita.jpg" />
            <Cards nome="Novena Sta. Teresinha do Menino Jesus" preco={30.00} img="teresinha.jpg" /> 
          </div>
    </div>
  )
}

export default CartaoProduto