import { useContext } from "react";
import { TasksContext } from "../context/TasksContext.js";

// Hook reutilizable para acceder al contexto de tareas
export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks debe usarse dentro de un <TasksProvider />");
  }
  return context;
}
