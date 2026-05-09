import { useEffect, useState } from "react";
import "./ContadorAutoAleatorio.css";

export default function ContadorAutoAleatorio() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    // crea un intervalo que suma un número aleatorio cada segundo
    const intervalo = setInterval(() => {
      const aleatorio = Math.floor(Math.random() * 10) + 1; // 1–10
      setContador((prev) => prev + aleatorio);
    }, 1000);

    // cleanup para detener el intervalo al desmontar
    return () => clearInterval(intervalo);
  }, []);

  return (
    <section className="card-auto">
      <h2>Ejercicio 3: Contador auto (+ aleatorio cada segundo)</h2>
      <p className="numero">{contador}</p>
    </section>
  );
}