import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) {
    return (
      <div className="py-6 text-center text-sm text-slate-400">
        No tienes tareas todavía. ✨
        <br />
        Crea tu primera desde “Nueva tarea”.
      </div>
    );
  }

  return (
    <ul className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1 custom-scroll">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}