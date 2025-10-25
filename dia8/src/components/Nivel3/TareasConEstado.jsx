import React, { useMemo, useState } from "react";

export default function TareasConEstado() {
  const [filtro, setFiltro] = useState("todas");
  const [tareas] = useState([
    { id: 1, texto: "Hacer ejercicio", completado: true },
    { id: 2, texto: "Leer un libro", completado: false },
    { id: 3, texto: "Aprender React", completado: true },
    { id: 4, texto: "Ordenar la casa", completado: false },
  ]);

  const visibles = useMemo(() => {
    if (filtro === "completadas") return tareas.filter((t) => t.completado);
    if (filtro === "pendientes") return tareas.filter((t) => !t.completado);
    return tareas;
  }, [filtro, tareas]);

  return (
    <div>
      <h2>Tareas (filtro por estado)</h2>
      <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        <option value="todas">Todas</option>
        <option value="completadas">Completadas</option>
        <option value="pendientes">Pendientes</option>
      </select>
      <ul>
        {visibles.map((t) => (
          <li key={t.id}>
            {t.texto} {t.completado ? "✅" : "⏳"}
          </li>
        ))}
      </ul>
    </div>
  );
}