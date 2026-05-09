import { UserProvider } from "../context/UserContext.jsx";
import { CounterProvider } from "../context/CounterContext.jsx";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import { LanguageProvider } from "../context/LanguageContext.jsx";
import { AuthProvider } from "../context/AuthContext.jsx";
import { CartProvider } from "../context/CartContext.jsx";

export default function AppProviders({ children }) {
  return (
    <UserProvider>
      <CounterProvider>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <CartProvider>{children}</CartProvider>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </CounterProvider>
    </UserProvider>
  );
}