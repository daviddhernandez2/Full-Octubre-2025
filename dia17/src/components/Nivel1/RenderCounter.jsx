import { useState, useRef } from "react";
import "./RenderCounter.css";

function RenderCounter() {
  const [count, setCount] = useState(0);

  // useRef para contar cuántas veces se ha renderizado el componente
  const rendersRef = useRef(0);

  // Cada vez que el componente se renderiza, aumentamos el contador del ref
  rendersRef.current = rendersRef.current + 1;

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="render-card">
      <h3 className="render-card__title">
        2. Contador + número de renders (useRef)
      </h3>
      <p className="render-card__description">
        Este componente muestra un contador normal con <code>useState</code> y
        el número de veces que el componente se ha renderizado usando{" "}
        <code>useRef</code>.
      </p>

      <div className="render-card__content">
        <div className="render-card__info">
          <span className="render-card__label">Valor del contador:</span>
          <span className="render-card__value">{count}</span>
        </div>

        <div className="render-card__info">
          <span className="render-card__label">Renders del componente:</span>
          <span className="render-card__badge">{rendersRef.current}</span>
        </div>
      </div>

      <button onClick={handleIncrement} className="render-card__button">
        Incrementar contador
      </button>
    </div>
  );
}

export default RenderCounter;