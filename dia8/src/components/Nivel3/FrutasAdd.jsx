import React, { useState } from "react";

export default function FrutasAdd() {
  const [frutas, setFrutas] = useState(["Manzana", "Banana"]);
  const [nueva, setNueva] = useState("");

  const add = () => {
    const val = nueva.trim();
    if (!val) return;
    // key única: usamos el valor en este ejemplo simple
    setFrutas((prev) => (prev.includes(val) ? prev : [...prev, val]));
    setNueva("");
  };

  return (
    <div>
      <h2>Frutas (+ añadir)</h2>
      <input
        placeholder="Nueva fruta"
        value={nueva}
        onChange={(e) => setNueva(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && add()}
      />
      <button onClick={add}>Añadir</button>
      <ul>
        {frutas.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </div>
  );
}