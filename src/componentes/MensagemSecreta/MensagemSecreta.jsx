import "./MensagemSecreta.css"

const MensagemSecreta = ({ mensagem }) => {

  return (
    <div>
        <h1>{mensagem ? "A esperança tem duas filhas lindas, a indignação e a coragem; a indignação nos ensina a não aceitar as coisas como estão; a coragem, a mudá-las.- Santo Agostinho":"🔒Mensagem Secreta!!!🔒"}</h1>
    </div>
  )
}

export default MensagemSecreta