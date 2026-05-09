import "./App.css";
import FocusInput from "./components/Nivel1/FocusInput.jsx";
import RenderCounter from "./components/Nivel1/RenderCounter.jsx";
import PreviousCounter from "./components/Nivel1/PreviousCounter.jsx";
import TimerWithRef from "./components/Nivel2/TimerWithRef.jsx";
import ScrollToBottom from "./components/Nivel2/ScrollToBottom.jsx";
import LiveChat from "./components/Nivel3/LiveChat.jsx";

function App() {
  return (
    <div className="app">
      <main className="app-main">
        <h1 className="app-title">Día 17 – useRef</h1>

        <section className="section">
          <h2 className="section-title">Nivel 1</h2>

          {/* Ejercicio 1: Enfocar input con useRef */}
          <FocusInput />

          {/* Ejercicio 2: Contador + número de renders */}
          <RenderCounter />

          {/* Ejercicio 3: Contador actual + valor anterior */}
          <PreviousCounter />
        </section>


        <section className="section">
          <h2 className="section-title">Nivel 2</h2>

          <TimerWithRef />
          <ScrollToBottom />
        </section>

        <section className="section">
          <h2 className="section-title">Nivel 3</h2>
          <LiveChat />
        </section>
      </main>
    </div>
  );
}

export default App;
