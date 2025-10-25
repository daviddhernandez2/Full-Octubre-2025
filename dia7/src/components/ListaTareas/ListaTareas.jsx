import './ListaTareas.css'

export default function ListaTareas({ tareas = [] }) {
  const hayTareas = tareas && tareas.length > 0

  return (
    <section className="lista-tareas">
      <h2>Lista de tareas</h2>

      {hayTareas ? (
        <ul>
          {tareas.map((t) => {
            const estadoClass = t.completada ? 'completada' : 'pendiente'
            const liClass = t.completada ? 'done' : ''
            return (
              <li key={t.id} className={liClass}>
                <span>{t.nombre}</span>
                <span className={`badge-estado ${estadoClass}`}>
                  {t.completada ? '✅ Completada' : '❌ Pendiente'}
                </span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p>
          <em>No hay tareas por ahora. ¡Añade una! </em>📝
        </p>
      )}
    </section>
  )
}