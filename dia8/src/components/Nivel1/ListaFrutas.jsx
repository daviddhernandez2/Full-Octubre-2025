export default function ListaFrutas() {
  const frutas = ["Manzana", "Banana", "Cereza", "Durazno", "Fresa"];

  return (
    <div>
      <h2>Lista de Frutas</h2>
      <ul>
        {frutas.map((fruta) => (
          <li key={fruta}>{fruta}</li>
        ))}
      </ul>
    </div>
  );
}
