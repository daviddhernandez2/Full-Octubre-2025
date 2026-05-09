// src/components/UsuarioItem.tsx
type Usuario = {
  id: number;
  nombre: string;
  email: string;
};

type UsuarioItemProps = {
  usuario: Usuario;
};

export function UsuarioItem({ usuario }: UsuarioItemProps) {
  return (
    <li>
      <strong>{usuario.nombre}</strong> – {usuario.email}
    </li>
  );
}