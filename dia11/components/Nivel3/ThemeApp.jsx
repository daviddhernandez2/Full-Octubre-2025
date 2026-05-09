import { useEffect, useState } from "react";
import "./ThemeApp.css";

export default function ThemeApp() {
  const [mode, setMode] = useState("light");     // "light" | "dark"
  const [animated, setAnimated] = useState(true); // true | false

  // Cargar preferencias al montar
  useEffect(() => {
    const savedMode = localStorage.getItem("theme-mode");
    const savedAnim = localStorage.getItem("theme-animated");
    if (savedMode === "light" || savedMode === "dark") setMode(savedMode);
    if (savedAnim === "true" || savedAnim === "false")
      setAnimated(savedAnim === "true");
  }, []);

  // Guardar cambios
  useEffect(() => {
    localStorage.setItem("theme-mode", mode);
  }, [mode]);
  useEffect(() => {
    localStorage.setItem("theme-animated", String(animated));
  }, [animated]);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));
  const toggleAnimated = () => setAnimated((a) => !a);

  return (
    <div className={`app ${mode} ${animated ? "animated" : ""}`}>
      <header className="app__header">
        <h3>Modo: {mode === "light" ? "☀️ Claro" : "🌙 Oscuro"}</h3>
        <div className="controls">
          <button className="btn" onClick={toggleMode}>
            Alternar modo
          </button>
          <button
            className={`btn ${animated ? "btn--on" : "btn--off"}`}
            onClick={toggleAnimated}
            title="Activa/desactiva animaciones de tema"
          >
            {animated ? "Animación: ON" : "Animación: OFF"}
          </button>
        </div>
      </header>

      <section className="app__content">
        <article className="card demo">
          <h4>Bloque de ejemplo</h4>
          <p>
            Este bloque cambia colores según el tema. Si la animación está activa,
            el cambio es suave y con una leve animación de escala.
          </p>
          <a className="link" href="#" onClick={(e)=>e.preventDefault()}>
            Enlace de ejemplo
          </a>
        </article>

        <article className="card grid-demo">
          <div className="pill">Píldora</div>
          <div className="pill">Componente</div>
          <div className="pill">Otro</div>
          <div className="pill">Elemento</div>
        </article>
      </section>
    </div>
  );
}