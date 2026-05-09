import { useState } from "react";
import "./FormEcho.css";

export default function FormEcho() {
  const [valor, setValor] = useState("");
  const [salida, setSalida] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setSalida(valor);
  };

  return (
    <section className="card-form">
      <h2>Ejercicio 1: Formulario para mostrar valor</h2>
      <form onSubmit={onSubmit} className="fila">
        <input
          className="input"
          placeholder="Escribe algo y envía"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
        <button className="btn" type="submit">Enviar</button>
      </form>
      <p className="salida">Salida: <strong>{salida || "(sin enviar)"}</strong></p>
    </section>
  );
}