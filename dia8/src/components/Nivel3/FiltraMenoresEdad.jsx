import { useMemo, useState } from "react";

const PERSONAS = [
  { id: 1, nombre: "Ana", edad: 16, ciudad: "Madrid" },
  { id: 2, nombre: "Luis", edad: 21, ciudad: "Barcelona" },
  { id: 3, nombre: "Marta", edad: 17, ciudad: "Valencia" },
  { id: 4, nombre: "Carlos", edad: 19, ciudad: "Bilbao" },
  { id: 5, nombre: "Lucía", edad: 15, ciudad: "Sevilla" },
];

export default function FiltraMenoresEdad() {
  const [soloMenores, setSoloMenores] = useState(true);
  const [edadMax, setEdadMax] = useState(18);

  const visibles = useMemo(() => {
    if (!soloMenores) return PERSONAS.filter((p) => p.edad <= edadMax);
    return PERSONAS.filter((p) => p.edad < 18);
  }, [soloMenores, edadMax]);

  const promedio = useMemo(() => {
    if (visibles.length === 0) return 0;
    const total = visibles.reduce((sum, p) => sum + p.edad, 0);
    return Math.round((total / visibles.length) * 10) / 10;
  }, [visibles]);

  return (
    <section className="card">
      <h2>Filtro de menores de edad</h2>

      <div className="filters-2">
        <label>
          <input
            type="checkbox"
            checked={soloMenores}
            onChange={(e) => setSoloMenores(e.target.checked)}
            style={{ width: "auto", marginRight: 8 }}
          />
          Mostrar solo menores (&lt; 18)
        </label>

        <label>
          Edad máxima: {edadMax}
          <input
            type="range"
            min="16"
            max="25"
            value={edadMax}
            onChange={(e) => setEdadMax(Number(e.target.value))}
            disabled={soloMenores}
          />
        </label>
      </div>

      {visibles.length === 0 ? (
        <p>No hay personas en este rango de edad.</p>
      ) : (
        <>
          <p>
            Coincidencias: <strong>{visibles.length}</strong> · Edad media:{" "}
            <strong>{promedio}</strong>
          </p>
          <ul>
            {visibles.map((p) => (
              <li key={p.id}>
                <span>{p.nombre}</span>
                <span>{p.edad} años — {p.ciudad}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
