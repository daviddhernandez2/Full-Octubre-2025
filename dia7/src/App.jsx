import './App.css'
import ListaFrutas from './components/ListaFrutas/ListaFrutas.jsx'
import ListaTareas from './components/ListaTareas/ListaTareas.jsx'
import ArticulosDestacados from './components/ArticulosDestacados/ArticulosDestacados.jsx'
import ListaUsuarios from './components/Nivel 3/ListaUsuarios/ListaUsuarios.jsx'

function App() {
  const frutas = ['Manzana', 'Pera', 'Uva', 'Naranja']

  const tareas = [
    { id: 1, nombre: 'Hacer la compra', completada: false },
    { id: 2, nombre: 'Estudiar React', completada: true },
    { id: 3, nombre: 'Entrenar', completada: false },
  ]

  const articulos = [
    { id: 1, titulo: 'Aprendiendo React', contenido: 'Cómo usar useState y useEffect', destacado: true },
    { id: 2, titulo: 'JavaScript Moderno', contenido: 'ES6+, async/await, módulos...', destacado: false },
    { id: 3, titulo: 'Diseño Web', contenido: 'Buenas prácticas con CSS y Flexbox', destacado: true },
  ]

  const usuarios = [
    { id: 1, nombre: 'David Hernández' },
    { id: 2, nombre: 'Irene Aliaga' },
    { id: 3, nombre: 'Pedro Cabrera' },
  ]

  return (
    <>
      <h1>Listas con React ⚡️</h1>

      <h2>React Nivel 1</h2>
      <ListaFrutas frutas={frutas} />
      <br></br>
      <ListaTareas tareas={tareas} />

      <h2>React Nivel 2</h2>
      <ArticulosDestacados articulos={articulos} />

      <ListaUsuarios usuarios={usuarios} />

    </>
  )
}

export default App