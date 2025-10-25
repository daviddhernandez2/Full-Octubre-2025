import { useState, useMemo } from 'react'
import ArticuloCard from '../ArticuloCard/ArticuloCard.jsx'
import './ArticulosDestacados.css'

export default function ArticulosDestacados({ articulos = [] }) {
  // useState para contar
  const [contador, setContador] = useState(0)

  // Filtramos los destacados (solo los que tengan destacado: true)
  const destacados = useMemo(
    () => articulos.filter((art) => art.destacado),
    [articulos]
  )

  const totalDestacados = destacados.length

  return (
    <section className="articulos-destacados">
      <header>
        <h2>Artículos Destacados</h2>
      </header>

      {totalDestacados === 0 ? (
        <p>No hay artículos destacados.</p>
      ) : (
        <div className="grid">
          {destacados.map((art) => (
            <ArticuloCard
              key={art.id}
              titulo={art.titulo}
              contenido={art.contenido}
            />
          ))}
        </div>
      )}
    </section>
  )
}