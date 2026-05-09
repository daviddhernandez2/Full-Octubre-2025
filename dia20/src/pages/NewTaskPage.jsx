import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks.js";

export default function NewTaskPage() {
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = titleRef.current.value.trim();
    const description = descriptionRef.current.value.trim();

    if (!title) {
      // Validación básica
      alert("El título es obligatorio.");
      titleRef.current.focus();
      return;
    }

    // Guardamos en el contexto
    addTask(title, description);

    // Limpiamos los campos
    titleRef.current.value = "";
    descriptionRef.current.value = "";

    // Navegamos a la lista
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 max-w-xl mx-auto"
    >
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-slate-200 mb-1"
        >
          Título
        </label>
        <input
          id="title"
          ref={titleRef}
          type="text"
          placeholder="Escribe tu recordatorio..."
          className="w-full rounded-2xl bg-slate-900/80 border border-slate-700 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-200 mb-1"
        >
          Descripción
        </label>
        <textarea
          id="description"
          ref={descriptionRef}
          rows={4}
          placeholder="Detalles adicionales (opcional)..."
          className="w-full rounded-2xl bg-slate-900/80 border border-slate-700 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-full text-sm border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-50 transition"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-5 py-2 rounded-full text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white shadow shadow-blue-500/40 transition"
        >
          Añadir tarea
        </button>
      </div>
    </form>
  );
}
