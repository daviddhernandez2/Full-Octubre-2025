
export default function ProductosCaros() {
  const productos = [
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Celular", precio: 800 },
    { id: 3, nombre: "Tablet", precio: 500 },
  ];
  const caros = productos.filter((p) => p.precio > 700);

  return (
    <div>
      <h2>Productos &gt; $700</h2>
      <ul>
        {caros.map((p) => (
          <li key={p.id}>{p.nombre} — ${p.precio}</li>
        ))}
      </ul>
    </div>
  );
}