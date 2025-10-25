// /src/App.jsx 

// 	• mathjs para las operaciones,
// 	•	react-hot-toast para errores,
// 	•	y framer-motion para animaciones de botones.

import { useState } from 'react'
import Calculator from './components/Calculator.jsx'
import { Toaster } from "react-hot-toast";
import './App.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <h1>Calculadora React⚡️</h1>
      <Toaster />
      <Calculator />
    </main>
  )
}

export default App