
import { useTheme } from "../../context/ThemeContext.jsx";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="widget">
      <h3 className="widget-title">ThemeContext</h3>
      <p className="widget-label">Tema actual</p>
      <span className={`badge badge-${theme}`}>
        {theme === "light" ? "Light" : "Dark"}
      </span>
      <button className="btn secondary full" onClick={toggleTheme}>
        Cambiar tema
      </button>
      <p className="widget-caption">
        El tema afecta al fondo y los colores del dashboard.
      </p>
    </div>
  );
}