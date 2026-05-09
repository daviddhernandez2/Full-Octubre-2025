import { useState } from "react";
import "./BotonToggle.css";

export default function BotonToggle() {
  const [activo, setActivo] = useState(false);

  return (
    <button
      className={`btn ${activo ? "btn--on" : "btn--off"}`}
      onClick={() => setActivo(!activo)}
    >
      {activo ? "Activo ✅" : "Inactivo ⭕"}
    </button>
  );
}