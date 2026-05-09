import "./index.css";

import { useTheme } from "./context/ThemeContext.jsx";

import Header from "./components/layout/Header.jsx";
import UserInfo from "./components/Nivel1/UserInfo.jsx";
import CounterControls from "./components/Nivel1/CounterControls.jsx";
import ThemeSwitcher from "./components/Nivel1/ThemeSwitcher.jsx";
import LanguageSwitcher from "./components/Nivel2/LanguageSwitcher.jsx";
import AuthStatus from "./components/Nivel2/AuthStatus.jsx";
import ProductList from "./components/Nivel3/ProductList.jsx";
import Cart from "./components/Nivel3/Cart.jsx";

function App() {
  const { theme } = useTheme();

  return (
    <div className={`dashboard theme-${theme}`}>
      <Header />

      <main className="dashboard-main">
        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Nivel 1 – Contextos básicos</h2>
            <p className="card-subtitle">
              User, Counter y Theme context para estados globales sencillos.
            </p>
          </div>
          <div className="card-grid">
            <UserInfo />
            <CounterControls />
            <ThemeSwitcher />
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Nivel 2 – Configuración</h2>
            <p className="card-subtitle">
              Idioma y autenticación como configuración compartida.
            </p>
          </div>
          <div className="card-grid">
            <LanguageSwitcher />
            <AuthStatus />
          </div>
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Nivel 3 – Carrito de compras</h2>
            <p className="card-subtitle">
              Ejemplo completo de <code>CartContext</code>.
            </p>
          </div>
          <div className="card-grid card-grid-2cols">
            <ProductList />
            <Cart />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;