import { useEffect, useState } from "react";
import "./Temporizador.css";

export default function Temporizador() {
  const [segundos, setSegundos] = useState(0);

  // useEffect crea un intervalo al montar el componente
  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    // cleanup → se ejecuta al desmontar (por buenas prácticas)
    return () => clearInterval(intervalo);
  }, []);

  return (
    <section className="card-timer">
      <h2>Ejercicio 2: Temporizador (useEffect + setInterval)</h2>
      <p className="tiempo">{segundos}s</p>
    </section>
  );
}