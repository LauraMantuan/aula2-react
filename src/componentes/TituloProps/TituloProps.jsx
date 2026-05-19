import "./TituloProps.css"

const TituloProps = ({descricao, cor, qtd, paragrafo}) => {
  return (
    <div className="container">
         <h2 style={{color: cor}}>A disciplina de {descricao ? descricao : "DEV "} 
            você vai aprender o Framework React</h2>
            { paragrafo ? <p className="paragrafo-props">Hoje a aula de {descricao} 
                tem {qtd} alunos</p> : ""
    }
       
    </div>
  )
}

export default TituloProps