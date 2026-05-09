import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  // Mensaje y status si vienen de un Response lanzado en el loader
  const status = error?.status || 500;
  const message = error?.statusText || error?.message || "Ha ocurrido un error";

  return (
    <section style={{ padding: 24 }}>
      <h1>⚠️ Error {status}</h1>
      <p style={{ marginTop: 8 }}>{message}</p>
      <p style={{ marginTop: 16 }}>
        <Link to="/" style={{ textDecoration: "underline" }}>Volver al inicio</Link>
      </p>
    </section>
  );
}