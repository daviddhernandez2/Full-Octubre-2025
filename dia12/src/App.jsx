import { useState } from 'react'
import EstilosBasicos from "./components/EstilosBasicos.jsx";
import './App.css'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
     <main style={wrapper}>
      <section style={section}>
        <h2 style={h2}>Nivel 1 — Estilos con React</h2>
        <EstilosBasicos />
      </section>
      </main>
    </>
  )
}

export default App
