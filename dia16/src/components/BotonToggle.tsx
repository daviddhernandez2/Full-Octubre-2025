// src/components/BotonToggle.tsx
import { useToggle } from "../hooks/useToggle";

export function BotonToggle() {
  const [activo, toggleActivo] = useToggle(false);

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Hook personalizado useToggle</h2>
      <button onClick={toggleActivo}>
        {activo ? "Activado ✅" : "Desactivado ⭕️"}
      </button>
    </section>
  );
}