// src/components/Saludo.tsx
type SaludoProps = {
  nombre: string;
};

export function Saludo({ nombre }: SaludoProps) {
  return <h2>Hola, {nombre}! 👋</h2>;
}