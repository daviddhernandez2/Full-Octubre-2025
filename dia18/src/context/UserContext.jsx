import { createContext, useContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const username = "David React"; // fijo para el ejercicio

  return (
    <UserContext.Provider value={{ username }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}