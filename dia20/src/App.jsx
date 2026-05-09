import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import NewTaskPage from "./pages/NewTaskPage.jsx";
import TaskDetailPage from "./pages/TaskDetailPage.jsx";
import Layout from "./components/Layout.jsx";

function App() {
  return (
    <Layout>
      {/* Definimos las rutas del ejercicio */}
      <Routes>
        {/* / → listado de tareas */}
        <Route path="/" element={<HomePage />} />

        {/* /new-task → formulario con useRef */}
        <Route path="/new-task" element={<NewTaskPage />} />

        {/* /task/:id → detalle de una tarea */}
        <Route path="/task/:id" element={<TaskDetailPage />} />

        {/* Podrías añadir una ruta * para 404 si quieres */}
      </Routes>
    </Layout>
  );
}

export default App;