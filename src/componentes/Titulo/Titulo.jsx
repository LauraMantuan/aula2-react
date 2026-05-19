import "./Titulo.css";

let nome = "Laura";

const Titulo = () => {
    
let nome = "Laura";
  return (
    <div className="container">
        <h1 className="titulo-principal">Aula 2 - Trabalhando com useState</h1>
        <h2 className="subtitulo">Olá, eu sou {nome}, e hoje vamos aprender um pouco 
            sobre o useState</h2>
        <p className="paragrafo">O useState é um hook fundamental do 
            React que permite  criar variáveis de estado em componentes funcionais.</p>
        <p className="paragrafo">Ele retorna um array com a variavel de estado (valor atual) e uma funnção para utilizá-la, forçando o 
            componente a renderizar novamente quando o valor muda.</p>
        <img src="download.png" alt="Imagem da logo do react e hook" 
        className="imagem-titulo"/>
    </div>
  )
}

export default Titulo;