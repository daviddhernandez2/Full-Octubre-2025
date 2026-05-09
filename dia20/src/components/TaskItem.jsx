import { Link } from "react-router-dom";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 bg-slate-800/70 hover:bg-slate-700/80 transition border border-slate-700/60"
    >
      {/* Check tipo Apple */}
      <button
        onClick={() => onToggle(task.id)}
        className={
          "flex items-center justify-center w-6 h-6 rounded-full border-2 transition " +
          (task.completed
            ? "border-green-400 bg-green-400 text-slate-900"
            : "border-slate-500 bg-transparent text-transparent group-hover:border-blue-400")
        }
      >
        {/* Icono de check */}
        <span className="text-xs font-bold">✓</span>
      </button>

      {/* Contenido de la tarea */}
      <div className="flex-1 min-w-0">
        <Link to={`/task/${task.id}`}>
          <p
            className={
              "text-sm sm:text-base font-medium truncate " +
              (task.completed ? "text-slate-400 line-through" : "text-slate-50")
            }
          >
            {task.title}
          </p>
          {task.description && (
            <p className="text-xs text-slate-400 truncate mt-0.5">
              {task.description}
            </p>
          )}
        </Link>
      </div>

      {/* Botón eliminar */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-xs text-slate-500 hover:text-red-400 px-2 py-1 rounded-full hover:bg-slate-900/60 transition opacity-0 group-hover:opacity-100"
      >
        Eliminar
      </button>
    </li>
  );
}