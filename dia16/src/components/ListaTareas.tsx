// src/components/ListaTareas.tsx
import { useState } from "react";

type Tarea = {
  id: number;
  texto: string;
  completada: boolean;
};

export function ListaTareas() {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: "Aprender TypeScript", completada: false },
    { id: 2, texto: "Repasar React", completada: true },
  ]);

  const toggleTarea = (id: number) => {
    setTareas((prevTareas) =>
      prevTareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completada: !tarea.completada }
          : tarea
      )
    );
  };

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Lista de tareas tipada</h2>
      <ul>
        {tareas.map((tarea) => (
          <li
            key={tarea.id}
            style={{
              cursor: "pointer",
              textDecoration: tarea.completada ? "line-through" : "none",
            }}
            onClick={() => toggleTarea(tarea.id)}
          >
            {tarea.texto} ({tarea.completada ? "Hecha ✅" : "Pendiente ⏳"})
          </li>
        ))}
      </ul>
    </section>
  );
}