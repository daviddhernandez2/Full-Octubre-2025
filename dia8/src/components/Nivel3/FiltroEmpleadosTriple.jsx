import { useMemo, useState } from "react";

const EMPLEADOS = [
  { id: 1, nombre: "Laura", departamento: "Ventas", tipo: "Tiempo completo", remoto: "Remoto" },
  { id: 2, nombre: "Andrés", departamento: "Marketing", tipo: "Tiempo completo", remoto: "Híbrido" },
  { id: 3, nombre: "Sofía", departamento: "Ventas", tipo: "Medio tiempo", remoto: "Presencial" },
  { id: 4, nombre: "Diego", departamento: "Producto", tipo: "Tiempo completo", remoto: "Remoto" },
  { id: 5, nombre: "María", departamento: "Producto", tipo: "Medio tiempo", remoto: "Híbrido" },
  { id: 6, nombre: "Javier", departamento: "Marketing", tipo: "Tiempo completo", remoto: "Presencial" },
];

export default function FiltroEmpleadosTriple() {
  const departamentos = ["Todos", ...new Set(EMPLEADOS.map((e) => e.departamento))];
  const tipos = ["Todos", ...new Set(EMPLEADOS.map((e) => e.tipo))];
  const modalidades = ["Todas", ...new Set(EMPLEADOS.map((e) => e.remoto))];

  const [dep, setDep] = useState("Todos");
  const [tipo, setTipo] = useState("Todos");
  const [modalidad, setModalidad] = useState("Todas");

  const visibles = useMemo(() => {
    return EMPLEADOS.filter((e) => {
      const depOk = dep === "Todos" || e.departamento === dep;
      const tipoOk = tipo === "Todos" || e.tipo === tipo;
      const modOk = modalidad === "Todas" || e.remoto === modalidad;
      return depOk && tipoOk && modOk;
    });
  }, [dep, tipo, modalidad]);

  return (
    <section className="card">
      <h2>Empleados (triple filtro)</h2>
      <div className="filters-3">
        <label>
          Departamento
          <select value={dep} onChange={(e) => setDep(e.target.value)}>
            {departamentos.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>
        <label>
          Tipo de jornada
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {tipos.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Modalidad
          <select value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
            {modalidades.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>
      </div>

      <p>
        Coincidencias: <strong>{visibles.length}</strong> / {EMPLEADOS.length}
      </p>

      {visibles.length === 0 ? (
        <p>No hay empleados que coincidan con todos los filtros.</p>
      ) : (
        <ul>
          {visibles.map((e) => (
            <li key={e.id}>
              <span>{e.nombre}</span>
              <span>
                {e.departamento} · {e.tipo} · {e.remoto}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
