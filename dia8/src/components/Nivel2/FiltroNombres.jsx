import { useMemo, useState } from "react";

export default function FiltroNombres() {
  const [q, setQ] = useState("");
  const nombres = [
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" },
    { id: 3, nombre: "Carlos" },
    { id: 4, nombre: "Marta" },
  ];

  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? nombres.filter((n) => n.nombre.toLowerCase().includes(t)) : nombres;
  }, [q]);

  return (
    <div>
      <h2>Filtro en tiempo real</h2>
      <input
        placeholder="Buscar nombre…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <ul>
        {filtrados.map((n) => (
          <li key={n.id}>{n.nombre}</li>
        ))}
      </ul>
    </div>
  );
}
