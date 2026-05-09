// src/components/UsuarioCard.tsx
type Usuario = {
  nombre: string;
  edad: number;
  activo: boolean;
};

type UsuarioCardProps = {
  usuario: Usuario;
};

export function UsuarioCard({ usuario }: UsuarioCardProps) {
  const { nombre, edad, activo } = usuario;

  const bgColor = activo ? "#5d8f3bff" : "#fee2e2"; // verde / rojo suave

  return (
    <div
      style={{
        backgroundColor: bgColor,
        padding: "1rem",
        borderRadius: "0.5rem",
        marginTop: "1rem",
      }}
    >
      <h3>{nombre}</h3>
      <p>Edad: {edad}</p>
      <p>Estado: {activo ? "Activo" : "Inactivo"}</p>
    </div>
  );
}