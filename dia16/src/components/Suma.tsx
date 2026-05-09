// src/components/Suma.tsx
function sumar(a: number, b: number): number {
  return a + b;
}

export function Suma() {
  const resultado = sumar(5, 7);

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Función tipada que suma</h2>
      <p>
        La suma de 5 + 7 es: <strong>{resultado}</strong>
      </p>
    </section>
  );
}