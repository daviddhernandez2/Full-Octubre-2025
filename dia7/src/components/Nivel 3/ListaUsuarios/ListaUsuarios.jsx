// src/components/ListaUsuarios/ListaUsuarios.jsx
import './ListaUsuarios.css'

export default function ListaUsuarios({ usuarios = [] }) {
  return (
    <section className="lista-usuarios">
      <h2>Lista de Usuarios</h2>
      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <ul>
          {usuarios.map((user) => (
            <li key={user.id}>{user.nombre}</li>
          ))}
        </ul>
      )}
    </section>
  )
}