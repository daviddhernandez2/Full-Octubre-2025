// src/components/dia13/SliderDesdeCero.jsx
import { useState } from "react";


/**
 * Slider desde 0
 * - Parte 1: Dibujamos el contenedor y mostramos una imagen.
 * - Parte 2: Añadimos useState para moverse por la lista con botones.
 */
function SliderDesdeCero({ images = [] }) {
  const [indexActivo, setIndexActivo] = useState(0);

  const hayImagenes = images.length > 0;
  const ultimaPosicion = hayImagenes ? images.length - 1 : 0;

  const handleNext = () => {
    setIndexActivo((prev) =>
      prev >= ultimaPosicion ? ultimaPosicion : prev + 1
    );
  };

  const handlePrev = () => {
    setIndexActivo((prev) => (prev <= 0 ? 0 : prev - 1));
  };

  if (!hayImagenes) {
    return (
      <div className="w-full max-w-xl mx-auto p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center">
        <p className="text-slate-400 text-sm">
          No hay imágenes en el slider.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* SLIDER */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
        <img
          src={images[indexActivo]}
          alt={`slide-${indexActivo}`}
          className="w-full h-64 object-cover transition-all duration-500 ease-out"
        />

        {/* Botones izquierda / derecha */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-sm"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-sm"
        >
          ›
        </button>

        {/* Indicadores (dots) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndexActivo(i)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                i === indexActivo ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SliderDesdeCero;