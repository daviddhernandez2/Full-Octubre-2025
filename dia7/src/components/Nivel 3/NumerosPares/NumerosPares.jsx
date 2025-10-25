// src/components/NumerosPares/NumerosPares.jsx
import './NumerosPares.css'

export default function NumerosPares() {
  // Generamos los 10 primeros números pares (0, 2, 4, ..., 18)
  const numerosPares = Array.from({ length: 10 }, (_, i) => i * 2)

  return (
    <section className="numeros-pares">
      <h2>Kata: Números Pares</h2>
      <ul>
        {numerosPares.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>
    </section>
  )
}