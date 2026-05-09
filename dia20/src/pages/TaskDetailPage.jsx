import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks.js";

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, toggleTaskCompleted, deleteTask } = useTasks();

  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="text-center py-10 text-sm text-slate-400">
        La tarea no existe o ha sido eliminada.
        <br />
        <button
          onClick={() => navigate("/")}
          className="mt-3 px-4 py-2 rounded-full border border-slate-700 text-slate-200 hover:border-slate-500 hover:text-slate-50 transition"
        >
          Volver a la lista
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div className="flex items-start gap-3">
        <button
          onClick={() => toggleTaskCompleted(task.id)}
          className={
            "mt-1 flex items-center justify-center w-7 h-7 rounded-full border-2 transition " +
            (task.completed
              ? "border-green-400 bg-green-400 text-slate-900"
              : "border-slate-500 bg-transparent text-transparent hover:border-blue-400")
          }
        >
          <span className="text-sm font-bold">✓</span>
        </button>
        <div className="flex-1">
          <h2
            className={
              "text-xl font-semibold " +
              (task.completed ? "text-slate-400 line-through" : "text-slate-50")
            }
          >
            {task.title}
          </h2>
          {task.description && (
            <p className="mt-2 text-sm text-slate-300 whitespace-pre-line">
              {task.description}
            </p>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Creada el{" "}
            {new Date(task.createdAt).toLocaleString("es-ES", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        </div>
      </div>

      <div className="flex justify-between pt-2 border-t border-slate-800 mt-4">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-full text-xs sm:text-sm border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-50 transition"
        >
          ← Volver
        </button>
        <button
          onClick={() => {
            const ok = confirm("¿Seguro que quieres eliminar esta tarea?");
            if (!ok) return;
            deleteTask(task.id);
            navigate("/");
          }}
          className="px-4 py-2 rounded-full text-xs sm:text-sm bg-red-500/90 hover:bg-red-600 text-white shadow shadow-red-500/30 transition"
        >
          Eliminar tarea
        </button>
      </div>
    </div>
  );
}
