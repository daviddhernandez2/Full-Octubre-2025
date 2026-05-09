import { useState } from "react";
import "./ListaAgregar.css";

export default function ListaAgregar() {
  // array inicial vacío
  const [elementos, setElementos] = useState([]);

  const agregarElemento = () => {
    const nuevo = `Elemento ${elementos.length + 1}`;
    setElementos([...elementos, nuevo]); // copia anterior + nuevo
  };

  return (
    <section className="card-lista">
      <h2>Ejercicio 3: Agregar elementos</h2>

      <button className="boton-agregar" onClick={agregarElemento}>
        Añadir elemento
      </button>

      <ul className="lista">
        {elementos.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}