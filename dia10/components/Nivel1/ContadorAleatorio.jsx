import { useState } from "react";
import "./ContadorAleatorio.css";

export default function ContadorAleatorio() {
  const [contador, setContador] = useState(0);

  const sumarAleatorio = () => {
    const numero = Math.floor(Math.random() * 10) + 1;
    setContador(contador + numero);
  };

  return (
    <section className="card">
      <h2>Ejercicio 1: Contador aleatorio</h2>
      <p className="numero">{contador}</p>
      <button className="boton" onClick={sumarAleatorio}>
        Sumar número aleatorio
      </button>
    </section>
  );
}