import Producto from "./Producto.jsx";

export default function ListaProductos() {
  const productos = [
    { id: 1, nombre: "Laptop", precio: 1200 },
    { id: 2, nombre: "Celular", precio: 800 },
    { id: 3, nombre: "Tablet", precio: 500 },
  ];

  return (
    <div>
      <h2>Productos</h2>
      <ul>
        {productos.map((p) => (
          <Producto key={p.id} nombre={p.nombre} precio={p.precio} />
        ))}
      </ul>
    </div>
  );
}
