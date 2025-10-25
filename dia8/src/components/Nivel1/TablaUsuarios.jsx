export default function TablaUsuarios() {
  const usuarios = [
    { id: 1, nombre: "Ana", edad: 25, ciudad: "Madrid" },
    { id: 2, nombre: "Luis", edad: 31, ciudad: "Sevilla" },
    { id: 3, nombre: "Marta", edad: 19, ciudad: "Valencia" },
  ];

  return (
    <div>
      <h2>Usuarios</h2>
      <table>
        <thead>
          <tr>
            <th>Nombre</th><th>Edad</th><th>Ciudad</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.nombre}</td><td>{u.edad}</td><td>{u.ciudad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}