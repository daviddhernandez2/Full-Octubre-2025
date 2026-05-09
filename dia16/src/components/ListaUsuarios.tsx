// src/components/ListaUsuarios.tsx
import { UsuarioItem } from "./UsuarioItem";

type Usuario = {
  id: number;
  nombre: string;
  email: string;
};

type ListaUsuariosProps = {
  usuarios: Usuario[];
};

export function ListaUsuarios({ usuarios }: ListaUsuariosProps) {
  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Lista de usuarios (prop tipada)</h2>
      <ul>
        {usuarios.map((usuario) => (
          <UsuarioItem key={usuario.id} usuario={usuario} />
        ))}
      </ul>
    </section>
  );
}