import { useState, useMemo } from "react";
import { useTasks } from "../hooks/useTasks.js";
import FilterBar from "../components/FilterBar.jsx";
import TaskList from "../components/TaskList.jsx";

export default function HomePage() {
  const { tasks, toggleTaskCompleted, deleteTask } = useTasks();

  // Estado local para el filtro (requisito: useState en la página principal)
  const [filter, setFilter] = useState("all");

  // Derivamos la lista filtrada (sin mutar el array original)
  const filteredTasks = useMemo(() => {
    if (filter === "completed") return tasks.filter((t) => t.completed);
    if (filter === "active") return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <div>
      <FilterBar filter={filter} setFilter={setFilter} />

      {/* Info pequeña arriba, tipo Recordatorios */}
      <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
        <span>{tasks.length} tareas en total</span>
        {filter !== "all" && (
          <span className="italic">
            Mostrando:{" "}
            {filter === "completed" ? "completadas" : "pendientes"}
          </span>
        )}
      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTaskCompleted}
        onDelete={deleteTask}
      />
    </div>
  );
}
