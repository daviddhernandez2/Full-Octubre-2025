// src/components/FormNombre.tsx
import { useState } from "react";

export function FormNombre() {
  const [nombre, setNombre] = useState<string>("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setNombre(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    alert(`Has enviado el nombre: ${nombre}`);
  };

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Formulario con TypeScript</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={nombre}
          onChange={handleChange}
        />
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Enviar
        </button>
      </form>
      <p>Nombre actual: {nombre || "—"}</p>
    </section>
  );
}