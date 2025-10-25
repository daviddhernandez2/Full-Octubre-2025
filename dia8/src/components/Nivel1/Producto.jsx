export default function Producto({ nombre, precio }) {
  return (
    <li className="producto">
      <strong>{nombre}</strong> — ${precio}
    </li>
  );
}