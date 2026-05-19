import "./Contador.css"
import { useState } from "react";

const Contador = () => {

  const [count, setCount] = useState(0)

  const incrementar = () => {
    setCount(count + 1)
  }

    return (
    <div>
        <h3 className="titulo-menor">Contador</h3>
         
        <button className="btn-incrementar" onClick={() => incrementar()}>
            Incremento 
        </button> {count}

    </div>
    )
}

export default Contador