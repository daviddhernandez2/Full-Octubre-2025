import { useRef } from "react";
import "./FocusInput.css";

function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="focus-card">
      <h3 className="focus-card__title">1. Enfocar input con useRef</h3>
      <p className="focus-card__description">
        Pulsa el botón y el campo de texto se enfocará automáticamente usando{" "}
        <code>useRef</code>.
      </p>

      <div className="focus-card__row">
        <input
          ref={inputRef}
          type="text"
          placeholder="Escribe algo..."
          className="focus-card__input"
        />
        <button onClick={handleFocus} className="focus-card__button">
          Enfocar input
        </button>
      </div>
    </div>
  );
}

export default FocusInput;