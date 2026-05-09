import { useState } from "react";
import "./CuadradoInteractivo.css";

export default function CuadradoInteractivo() {
  const [hover, setHover] = useState(false);
  const [clicked, setClicked] = useState(false);

  return (
    <div
      className={[
        "square",
        hover ? "square--hover" : "",
        clicked ? "square--clicked" : "",
      ].join(" ").trim()}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => setClicked((v) => !v)}
      role="button"
      aria-label="Cuadrado interactivo"
      tabIndex={0}
    />
  );
}