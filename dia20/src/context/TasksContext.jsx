import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { TasksContext } from "./TasksContext.js";

const LOCAL_STORAGE_KEY = "reminders-tasks";

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    // 1. Intentamos leer de localStorage al iniciar
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!stored) return [];
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error("Error parseando tareas de localStorage", error);
      return [];
    }
  });

  // 2. Guardar siempre que cambien las tareas
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // 3. Añadir tarea
  const addTask = (title, description) => {
    const newTask = {
      id: uuidv4(),        // ID único con uuid
      title,
      description,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]); // añadimos al inicio (como Recordatorios)
  };

  // 4. Eliminar tarea
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // 5. Marcar como completada / pendiente
  const toggleTaskCompleted = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 6. Buscar tarea por id (para la página de detalle)
  const getTaskById = (id) => tasks.find((task) => task.id === id);

  const value = {
    tasks,
    addTask,
    deleteTask,
    toggleTaskCompleted,
    getTaskById,
  };

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}
