import { NavLink } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-4xl">
        {/* Cabecera tipo app Apple */}
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Recordatorios
            </h1>
            <p className="text-sm text-slate-400">
              Gestión sencilla de tareas.
            </p>
          </div>

          {/* Navegación */}
          <nav className="flex gap-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                [
                  "px-3 py-1.5 rounded-full text-sm border transition",
                  isActive
                    ? "bg-slate-100 text-slate-900 border-slate-100"
                    : "border-slate-700 hover:border-slate-500",
                ].join(" ")
              }
            >
              Lista
            </NavLink>
            <NavLink
              to="/new-task"
              className={({ isActive }) =>
                [
                  "px-3 py-1.5 rounded-full text-sm border transition",
                  isActive
                    ? "bg-blue-500 text-white border-blue-500"
                    : "border-slate-700 hover:border-blue-400 hover:text-blue-300",
                ].join(" ")
              }
            >
              Nueva tarea
            </NavLink>
          </nav>
        </header>

        {/* Card principal */}
        <main className="bg-slate-900/70 border border-slate-800 rounded-3xl shadow-xl shadow-black/40 backdrop-blur-xl p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}