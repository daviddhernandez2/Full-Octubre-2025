import React, { useMemo, useState } from "react";

export default function FiltroCategoriaProductos() {
  const productos = [
    { id: 1, nombre: "Laptop", categoria: "Electrónica" },
    { id: 2, nombre: "Camiseta", categoria: "Ropa" },
    { id: 3, nombre: "Celular", categoria: "Electrónica" },
    { id: 4, nombre: "Zapatos", categoria: "Ropa" },
    { id: 5, nombre: "Audífonos", categoria: "Electrónica" },
  ];
  const categorias = ["Todas", ...new Set(productos.map((p) => p.categoria))];
  const [cat, setCat] = useState("Todas");

  const visibles = useMemo(
    () => (cat === "Todas" ? productos : productos.filter((p) => p.categoria === cat)),
    [cat]
  );

  return (
    <div>
      <h2>Filtrar por categoría</h2>
      <select value={cat} onChange={(e) => setCat(e.target.value)}>
        {categorias.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <ul>
        {visibles.map((p) => (
          <li key={p.id}>{p.nombre} — {p.categoria}</li>
        ))}
      </ul>
    </div>
  );
}