import { useEffect, useState } from "react";
import "./FetchAPI.css";

export default function FetchAPI() {
  const [precio, setPrecio] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // useEffect se ejecuta una vez al montar
  useEffect(() => {
    const obtenerPrecioBTC = async () => {
      try {
        setCargando(true);
        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=eur"
        );
        if (!res.ok) throw new Error("Error al obtener datos de la API");
        const data = await res.json();
        setPrecio(data.bitcoin.eur);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerPrecioBTC();

    // 🔁 Opcional: actualiza cada 30 segundos
    const interval = setInterval(obtenerPrecioBTC, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="card-fetch">
      <h2>Precio actual de Bitcoin (EUR)</h2>

      {cargando && <p className="estado">Cargando...</p>}
      {error && <p className="error">Error: {error}</p>}
      {precio && (
        <p className="resultado-precio">
          💰 {precio.toLocaleString("es-ES")} €
        </p>
      )}
    </section>
  );
}