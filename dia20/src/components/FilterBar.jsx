export default function FilterBar({ filter, setFilter }) {
  const filters = [
    { id: "all", label: "Todas" },
    { id: "active", label: "Pendientes" },
    { id: "completed", label: "Completadas" },
  ];

  return (
    <div className="flex items-center justify-between gap-4 mb-4">
      <h2 className="text-lg font-medium text-slate-100">Mis tareas</h2>
      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={
              "px-3 py-1.5 rounded-full text-xs sm:text-sm border transition " +
              (filter === f.id
                ? "bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/30"
                : "border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100")
            }
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}