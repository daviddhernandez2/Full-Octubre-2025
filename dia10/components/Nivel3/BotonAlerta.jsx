import "./BotonAlerta.css";

export default function BotonAlerta({ mensaje = "¡Hola desde React!" }) {
  return (
    <section className="card-alerta">
      <h2> Ejercicio 4 : Botón con alerta</h2>
      <button className="btn-alerta" onClick={() => alert(mensaje)}>
        Mostrar alerta
      </button>
    </section>
  );
}