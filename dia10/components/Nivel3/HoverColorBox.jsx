import { useState } from "react";
import "./HoverColorBox.css";

export default function HoverColorBox() {
  const [hover, setHover] = useState(false);

  return (
    <section className="card-hover">
      <h2>Ejercicio 5 : Color en hover</h2>
      <div
        className={`box ${hover ? "on" : ""}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        role="presentation"
      />
      <p>Estado: <strong>{hover ? "mouse encima" : "mouse fuera"}</strong></p>
    </section>
  );
}