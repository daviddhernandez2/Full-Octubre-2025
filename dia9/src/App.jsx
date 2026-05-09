import Saludo from './components/Nivel1/Saludo.jsx';
import Perfil from './components/Nivel1/Perfil.jsx';
import Producto from './components/Nivel1/Producto.jsx';
import Tarjeta from './components/Nivel2/Tarjeta.jsx';
import Avatar from './components/Nivel2/Avatar.jsx';

function App() {
  return (
    <div className="app">
      <Saludo nombre="David" />

      <div className="grid">
        <Perfil nombre="David Hernández" edad={27} />
        <Producto nombre="Sudadera Phidias Harmony" precio={69.9} />
        <Tarjeta titulo="Avatar + Info (Nivel 2 dentro de Tarjeta)">
          <div className="row">
            <Avatar url="https://i.pravatar.cc/150?img=12" alt="Usuario activo" />
            <span className="badge">usuario activo</span>
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}

export default App;
