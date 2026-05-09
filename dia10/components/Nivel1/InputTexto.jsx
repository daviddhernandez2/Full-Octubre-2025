import { useState } from "react";
import "./InputTexto.css";

export default function InputTexto() {
  const [texto, setTexto] = useState("");

  return (
    <section className="card-input">
      <h2>Ejercicio 4: Input controlado</h2>

      <input
        className="campo"
        type="text"
        placeholder="Escribe algo..."
        value={texto} // valor controlado por el estado
        onChange={(e) => setTexto(e.target.value)} // evento al escribir
      />

      <p className="resultado">
        <span>Valor actual:</span> {texto || "(vacío)"}
      </p>
    </section>
  );
}