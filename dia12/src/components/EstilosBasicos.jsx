import { useState } from "react";

export default function EstilosBasicos() {
  // 1) Inline styles directos
  const tituloInline = { color: "blue" }; // h1 azul
  const botonInline = { backgroundColor: "green", color: "white", padding: "10px 14px", border: "none", borderRadius: "10px", cursor: "pointer" };

  // 2) Objeto de estilos reutilizable
  const styles = {
    title: { color: "#2563eb", marginTop: "16px" },
    button: {
      backgroundColor: "#22c55e",
      color: "white",
      padding: "10px 14px",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      marginLeft: "8px",
    },
  };

  // 3) Estilos dinámicos con useState (rojo/azul)
  const [isRed, setIsRed] = useState(true);
  const dynamicBtn = {
    backgroundColor: isRed ? "crimson" : "royalblue",
    color: "white",
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginLeft: "8px",
    transition: "background-color .25s ease",
  };

  return (
    <div>
      <h1 style={tituloInline}>Título con Inline Styles (azul)</h1>
      <button style={botonInline}>Botón inline (verde)</button>

      <h1 style={styles.title}>Título con objeto "styles"</h1>
      <button style={styles.button}>Botón con objeto "styles"</button>

      <div style={{ marginTop: 16 }}>
        <button style={dynamicBtn} onClick={() => setIsRed((v) => !v)}>
          Cambiar entre Rojo/Azul
        </button>
      </div>
    </div>
  );
}