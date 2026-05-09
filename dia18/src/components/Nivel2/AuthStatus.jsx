import { useAuth } from "../../context/AuthContext.jsx";

export default function AuthStatus() {
  const { isLoggedIn, toggleAuth } = useAuth();

  return (
    <div className="widget">
      <h3 className="widget-title">AuthContext</h3>
      <p className="widget-label">Estado de sesión</p>
      <span className={`badge ${isLoggedIn ? "badge-success" : "badge-danger"}`}>
        {isLoggedIn ? "Usuario logueado" : "Invitado"}
      </span>
      <button className="btn primary full" onClick={toggleAuth}>
        {isLoggedIn ? "Cerrar sesión" : "Iniciar sesión"}
      </button>
      <p className="widget-caption">
        Los componentes podrían mostrar contenido distinto según este estado.
      </p>
    </div>
  );
}