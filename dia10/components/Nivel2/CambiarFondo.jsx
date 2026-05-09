import { useEffect, useState } from "react";
import "./CambiarFondo.css";

export default function CambiarFondo() {
  const [color, setColor] = useState("#0b1220");

  // Genera un color aleatorio en formato hsl
  const generarColor = () => {
    const h = Math.floor(Math.random() * 360);
    const s = Math.floor(Math.random() * 40) + 60; // saturación 60–100
    const l = Math.floor(Math.random() * 30) + 30; // luminosidad 30–60
    return `hsl(${h}, ${s}%, ${l}%)`;
  };

  useEffect(() => {
    // Cambia el color cada 3 segundos
    const intervalo = setInterval(() => {
      setColor(generarColor());
    }, 3000);

    // Limpieza del intervalo al desmontar
    return () => clearInterval(intervalo);
  }, []);

  // Actualiza el color del fondo del body
  useEffect(() => {
    document.body.style.backgroundColor = color;
    // Al desmontar, vuelve al color original
    return () => {
      document.body.style.backgroundColor = "#0b1220";
    };
  }, [color]);

  return (
    <section className="card-fondo">
      <h2>Ejercicio 4: Cambiar fondo cada 3 segundos</h2>
      <p className="color-actual">{color}</p>
    </section>
  );
}