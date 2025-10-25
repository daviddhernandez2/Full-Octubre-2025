import './App.css'

// Nivel 1
import ListaFrutas from "./components/Nivel1/ListaFrutas";
import ListaProductos from "./components/Nivel1/ListaProductos";
import TablaUsuarios from "./components/Nivel1/TablaUsuarios";

// Nivel 2
import ProductosCaros from "./components/Nivel2/ProductosCaros";
import FiltroNombres from "./components/Nivel2/FiltroNombres";
import ListaTareasEliminar from "./components/Nivel2/ListaTareasEliminar";
import ContarMayores from "./components/Nivel2/ContarMayores";

// Nivel 3
import FrutasAdd from "./components/Nivel3/FrutasAdd";
import FiltroCategoriaProductos from "./components/Nivel3/FiltroCategoriaProductos";
import FiltraMenoresEdad from "./components/Nivel3/FiltraMenoresEdad";
import FiltroEmpleadosTriple from "./components/Nivel3/FiltroEmpleadosTriple";

function App() {
  return (
    <>

      {/* Nivel 1 */}
      <ListaFrutas />
      <br></br>
      <ListaProductos />
      <br></br>
      <TablaUsuarios />
      <br></br>

      {/* Nivel 2 */}
      <ProductosCaros />
      <br></br>
      <FiltroNombres />
      <br></br>
      <ListaTareasEliminar />
      <br></br>
      <ContarMayores />
      <br></br>

      {/* Nivel 3 */}
      <FrutasAdd />
      <br></br>
      <FiltroCategoriaProductos />
      <br></br>
      <FiltraMenoresEdad />
      <br></br>
      <FiltroEmpleadosTriple />
    </>
  )
}

export default App
