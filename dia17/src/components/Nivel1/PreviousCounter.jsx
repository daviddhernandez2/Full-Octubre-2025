import { useState, useRef, useEffect } from "react";
import "./PreviousCounter.css";

function PreviousCounter() {
  const [count, setCount] = useState(0);

  // useRef para guardar el valor anterior del contador
  const previousCountRef = useRef(count);

  useEffect(() => {
    // Después de cada cambio de count, guardamos el valor actual
    // para usarlo como "anterior" en el siguiente render
    previousCountRef.current = count;
  }, [count]);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="prev-card">
      <h3 className="prev-card__title">
        3. Contador actual y anterior (useRef)
      </h3>
      <p className="prev-card__description">
        Aquí mostramos el valor actual del contador usando{" "}
        <code>useState</code> y el valor anterior guardado con{" "}
        <code>useRef</code>.
      </p>

      <div className="prev-card__grid">
        <div className="prev-card__box prev-card__box--current">
          <span className="prev-card__label">Actual</span>
          <span className="prev-card__number">{count}</span>
        </div>

        <div className="prev-card__box prev-card__box--previous">
          <span className="prev-card__label">Anterior</span>
          <span className="prev-card__number">
            {previousCountRef.current}
          </span>
        </div>
      </div>

      <button onClick={handleIncrement} className="prev-card__button">
        Incrementar contador
      </button>
    </div>
  );
}

export default PreviousCounter;