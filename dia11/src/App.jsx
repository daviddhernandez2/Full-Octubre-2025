import { useState } from 'react'
//NIVEL 1
import BotonToggle from "../components/Nivel1/BotonToggle.jsx";
import CuadradoInteractivo from "../components/Nivel1/CuadradoInteractivo.jsx";
//NIVEL 2
import ListaToggle from "../components/Nivel2/ListaToggle.jsx";
import ListaHoverGrow from "../components/Nivel2/ListaHoverGrow.jsx";
import ListaGrowOnButton from "../components/Nivel2/ListaGrowOnButton.jsx";
//NIVEL 3
import ThemeApp from "../components/Nivel3/ThemeApp.jsx";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main className="page">
        <h1>Día 11 — useState + clases</h1>

        <section>
          <h2>Nivel 1</h2>
          <div className="grid">
            <div className="card">
              <h3>Botón que cambia color y texto</h3>
              <BotonToggle />
            </div>
            <div className="card">
              <h3>Cuadrado interactivo</h3>
              <CuadradoInteractivo />
            </div>
          </div>
        </section>


        <section>
          <h2>Nivel 2</h2>
          <div className="grid">
            <div className="card">
              <h3>Lista con ítems que cambian texto/color al click</h3>
              <ListaToggle />
            </div>
            <div className="card">
              <h3>Lista que crece y cambia color al pasar el mouse</h3>
              <ListaHoverGrow />
            </div>
            <div className="card">
              <h3>Lista que aumenta tamaño con botón</h3>
              <ListaGrowOnButton />
            </div>
          </div>
        </section>
        <section>
          <h2>Nivel 3</h2>
          <ThemeApp />
        </section>
      </main>
    </>
  )
}

export default App
