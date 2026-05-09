// src/App.tsx
import { useState } from "react";
import "./App.css";
import { Saludo } from "./components/Saludo";
import { FormNombre } from "./components/FormNombre";
import { Suma } from "./components/Suma";
import { ListaTareas } from "./components/ListaTareas";
import { UsuarioCard } from "./components/UsuarioCard";
import Contador from "./components/Contador";
import { BotonToggle } from "./components/BotonToggle";
import { ListaUsuarios } from "./components/ListaUsuarios";

const usuariosMock = [
  { id: 1, nombre: "David", email: "david@example.com" },
  { id: 2, nombre: "Ana", email: "ana@example.com" },
  { id: 3, nombre: "Carlos", email: "carlos@example.com" },
];


function App() {
  const [contador, setContador] = useState<number>(0);
  const aumentar = () => setContador((prev) => prev + 1);

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>Día 16 – TypeScript en React</h1>

      <Saludo nombre="David" />

      <section style={{ marginTop: "2rem" }}>
        <h2>Contador tipado</h2>
        <p>Valor actual: {contador}</p>
        <button onClick={aumentar}>+1</button>
      </section>

      <FormNombre />
      <Suma />
      <ListaTareas />

      <section style={{ marginTop: "2rem" }}>
        <h2>UsuarioCard</h2>
        <UsuarioCard
          usuario={{ nombre: "David", edad: 27, activo: true }}
        />
      </section>
      <Contador />
      <BotonToggle />
      <Saludo nombre="David" />
      <ListaUsuarios usuarios={usuariosMock} />

    </main>
  );
}

export default App;