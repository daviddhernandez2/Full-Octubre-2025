import { useEffect, useState } from "react";
import "./KeyPressDetector.css";

export default function KeyPressDetector({ objetivo = "k" }) {
  const [ultima, setUltima] = useState("(ninguna)");
  const [detectada, setDetectada] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      const press = e.key;
      setUltima(press);
      setDetectada(press.toLowerCase() === String(objetivo).toLowerCase());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [objetivo]);

  return (
    <section className="card-key">
      <h2>Ejercicio 3:  Detectar tecla</h2>
      <p>Objetivo: <strong>{objetivo}</strong></p>
      <p>Última tecla: <span className="badge">{ultima}</span></p>
      <p className={`estado ${detectada ? "ok" : ""}`}>
        {detectada ? "¡Detectada!" : "Esperando…"}
      </p>
    </section>
  );
}