import './ListaFrutas.css'

export default function ListaFrutas({ frutas = [] }) {
  return (
    <section className="lista-frutas">
      <h2>
        Lista de frutas <small>({frutas.length} en total)</small>
      </h2>
      <ul>
        {frutas.map((fruta, idx) => (
          <li key={`${fruta}-${idx}`}>{fruta}</li>
        ))}
      </ul>
    </section>
  )
}