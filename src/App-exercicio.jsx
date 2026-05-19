import "./App.css"
import BoasVindas from "./componentes/Boas-vindas/Boas-vindas"
import CartaoProduto from "./componentes/CartaoProduto/CartaoProduto"
import MensagemSecreta from "./componentes/MensagemSecreta/MensagemSecreta"

const App = () => {
  return (
      <>
       <BoasVindas nome="Laura"/>
       <MensagemSecreta  mensagem={true} />
       <MensagemSecreta/>
       <hr />
        <CartaoProduto />

      </>
  )
}

export default App