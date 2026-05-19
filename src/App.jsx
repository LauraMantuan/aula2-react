import "./App.css"
import Contador from "./componentes/Contador/Contador"
import Titulo from "./componentes/Titulo/Titulo"
import TituloProps from "./componentes/TituloProps/TituloProps"
import TituloUseState from "./componentes/TituloUseState/TituloUseState"

const App = () => {
  return (
      <>
        <Titulo />
        <hr />
        <TituloProps
          descricao="FrontEnd" 
          cor="#61dafb"
        />
        <hr />
        <TituloProps 
          cor="red"
          qtd={30}
          paragrafo={true}
        />
        <hr />
        <TituloUseState
        cor="orange"/>
        <TituloUseState cor="pink"/>
        <hr />
        <Contador/>
      </>
  )
}

export default App