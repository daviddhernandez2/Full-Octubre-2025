import { useRef } from "react";
import "./ScrollToBottom.css";

function ScrollToBottom() {
  const containerRef = useRef(null);

  const handleScrollBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  };

  return (
    <div className="scroll-card">
      <h3 className="scroll-card__title">
        5. Scroll hasta el final con useRef
      </h3>
      <p className="scroll-card__description">
        Este contenedor tiene mucho contenido. Al pulsar el botón, usamos{" "}
        <code>useRef</code> para mover el scroll hasta el final.
      </p>

      <div ref={containerRef} className="scroll-card__container">
        {Array.from({ length: 30 }).map((_, index) => (
          <p key={index} className="scroll-card__line">
            Línea de contenido #{index + 1}
          </p>
        ))}
      </div>

      <button onClick={handleScrollBottom} className="scroll-card__button">
        Ir al final
      </button>
    </div>
  );
}

export default ScrollToBottom;