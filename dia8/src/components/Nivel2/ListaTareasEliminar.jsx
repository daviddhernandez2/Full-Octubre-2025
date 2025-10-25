import { useState } from "react";

const BASE_TAREAS = [
  { id: 1, texto: "Estudiar React", prioridad: "alta" },
  { id: 2, texto: "Comprar fruta", prioridad: "media" },
  { id: 3, texto: "Enviar informe", prioridad: "alta" },
  { id: 4, texto: "Regar las plantas", prioridad: "baja" },
];

export default function ListaTareasEliminar() {
  const [tareas, setTareas] = useState(BASE_TAREAS);

  const eliminar = (id) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  const resetear = () => setTareas(BASE_TAREAS);

  return (
    <section className="card">
      <h2>Tareas (eliminar)</h2>
      {tareas.length === 0 ? (
        <div>
          <p>No quedan tareas pendientes.</p>
          <button onClick={resetear}>Restaurar lista</button>
        </div>
      ) : (
        <ul>
          {tareas.map((t) => (
            <li key={t.id}>
              <span>
                {t.texto}{" "}
                <span className="badge">Prioridad: {t.prioridad}</span>
              </span>
              <button onClick={() => eliminar(t.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
