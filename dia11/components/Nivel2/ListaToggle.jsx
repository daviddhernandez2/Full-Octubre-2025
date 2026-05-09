import { useState } from "react";
import "./ListaToggle.css";

const datosIniciales = [
  { id: 1, texto: "Elemento 1", activo: false },
  { id: 2, texto: "Elemento 2", activo: false },
  { id: 3, texto: "Elemento 3", activo: false },
];

export default function ListaToggle() {
  const [items, setItems] = useState(datosIniciales);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? {
            ...it,
            activo: !it.activo,
            texto: !it.activo ? "¡Hecho! ✅" : `Elemento ${it.id}`,
          }
          : it
      )
    );
  };

  return (
    <ul className="list">
      {items.map((it) => (
        <li
          key={it.id}
          className={`list__item ${it.activo ? "list__item--on" : ""}`}
          onClick={() => toggleItem(it.id)}
        >
          {it.texto}
        </li>
      ))}
    </ul>
  );
}