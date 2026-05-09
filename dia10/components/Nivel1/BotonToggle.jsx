import { useState } from "react";
import "./BotonToggle.css";

export default function BotonToggle() {
  // estado inicial apagado (false)
  const [encendido, setEncendido] = useState(false);

  // función para invertir el estado
  const alternar = () => setEncendido((prev) => !prev);

  return (
    <section className="card-toggle">
      <h2>Ejercicio 2: Encendido / Apagado</h2>
      <p className={`estado ${encendido ? "on" : "off"}`}>
        {encendido ? "Encendido" : "Apagado"}
      </p>
      <button className="boton-toggle" onClick={alternar}>
        {encendido ? "Apagar" : "Encender"}
      </button>
    </section>
  );
}