// src/components/Contador.tsx
import { useState } from "react";

export default function Contador() {
  const [count, setCount] = useState<number>(0);

  const handleClick = (): void => {
    setCount((prev) => prev + 1);
  };

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>Contador migrado a TypeScript</h2>
      <p>Has hecho click {count} veces</p>
      <button onClick={handleClick}>Sumar</button>
    </section>
  );
}