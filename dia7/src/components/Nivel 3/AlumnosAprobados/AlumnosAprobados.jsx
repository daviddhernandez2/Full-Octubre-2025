// src/components/AlumnosAprobados/AlumnosAprobados.jsx
import './AlumnosAprobados.css'

export default function AlumnosAprobados({ alumnos = [] }) {
  // Filtrar directamente los aprobados (nota >= 5)
  const aprobados = alumnos.filter((alumno) => alumno.nota >= 5)

  return (
    <section className="alumnos-aprobados">
      <h2>Kata: Alumnos Aprobados</h2>
      {aprobados.length === 0 ? (
        <p>No hay alumnos aprobados 😔</p>
      ) : (
        <ul>
          {aprobados.map((a) => (
            <li key={a.nombre}>
              {a.nombre} — <strong>{a.nota}</strong> ✅
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}