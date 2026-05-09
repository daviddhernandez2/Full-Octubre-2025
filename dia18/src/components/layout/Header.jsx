import { useUser } from "../../context/UserContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

export default function Header() {
  const { username } = useUser();
  const { isLoggedIn } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="dashboard-header">
      <div>
        <h1 className="dashboard-title">Día 18 – useContext</h1>
        <p className="dashboard-subtitle">
          Resumen de contextos y estados globales.
        </p>
      </div>

      <div className="header-right">
        <div className="user-pill">
          <span className="user-avatar">{username.charAt(0)}</span>
          <div>
            <p className="user-name">{username}</p>
            <p className="user-status">
              {isLoggedIn ? "Logueado ✅" : "Invitado ❌"}
            </p>
          </div>
        </div>

        <button className="btn ghost" onClick={toggleTheme}>
          Tema: {theme === "light" ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}