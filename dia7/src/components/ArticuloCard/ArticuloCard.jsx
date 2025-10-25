// src/components/ArticuloCard/ArticuloCard.jsx
import './ArticuloCard.css'

export default function ArticuloCard({ titulo, contenido }) {
  return (
    <article className="articulo-card">
      <h3>{titulo}</h3>
      <p>{contenido}</p>
    </article>
  )
}