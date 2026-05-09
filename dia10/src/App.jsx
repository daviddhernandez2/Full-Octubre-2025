
import './App.css'
// Nivel 1
import ContadorAleatorio from "../components/Nivel1/ContadorAleatorio";
import BotonToggle from "../components/Nivel1/BotonToggle";
import ListaAgregar from '../components/Nivel1/ListaAgregar';
import InputTexto from "../components/Nivel1/InputTexto";
// Nivel 2
import FetchAPI from "../components/Nivel2/FetchAPI";
import Temporizador from "../components/Nivel2/Temporizador";
import ContadorAutoAleatorio from "../components/Nivel2/ContadorAutoAleatorio";
import CambiarFondo from "../components/Nivel2/CambiarFondo";
// Nivel 3
import FormEcho from "../components/Nivel3/FormEcho";
import KeyPressDetector from "../components/Nivel3/KeyPressDetector";
import BotonAlerta from "../components/Nivel3/BotonAlerta";
import HoverColorBox from "../components/Nivel3/HoverColorBox";

function App() {

  return (
    <>
      <main style={{ padding: "40px", textAlign: "center" }}>
        <h1>Día 10</h1>
        <h2 style={{ color: "#a5b4fc", marginTop: "60px" }}>Nivel 1: useState básico</h2>
        <ContadorAleatorio />
        <BotonToggle />
        <ListaAgregar />
        <InputTexto />
        {/* NIVEL 2 */}
        <h2 style={{ color: "#a5b4fc", marginTop: "60px" }}>Nivel 2: useEffect (montado o tiempo)</h2>
        <FetchAPI />
        <Temporizador />
        <ContadorAutoAleatorio />
        <CambiarFondo />
        {/* NIVEL 3 */}
        <h2 style={{ color: "#a5b4fc", marginTop: "60px" }}>Nivel 3 – Eventos y reacciones</h2>
        <FormEcho />
        <KeyPressDetector objetivo="k" />
        <BotonAlerta mensaje="¡Hola, David!" />
        <HoverColorBox />

      </main>
    </>
  )
}

export default App
