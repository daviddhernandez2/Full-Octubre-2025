import "./ListaHoverGrow.css";

export default function ListaHoverGrow() {
  const items = ["Manzana", "Banana", "Cereza", "Dátil", "Uva"];
  return (
    <ul className="hoverlist">
      {items.map((txt, i) => (
        <li key={i} className="hoverlist__item">{txt}</li>
      ))}
    </ul>
  );
}