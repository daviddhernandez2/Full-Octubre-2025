export default function ContarMayores() {
  const personas = [
    { id: 1, nombre: "Ana", edad: 25 },
    { id: 2, nombre: "Luis", edad: 17 },
    { id: 3, nombre: "Carlos", edad: 22 },
    { id: 4, nombre: "Marta", edad: 15 },
  ];
  const mayores = personas.filter((p) => p.edad >= 18).length;

  return (
    <div>
      <h2>Mayores de 18</h2>
      <p>Total: <strong>{mayores}</strong> de {personas.length}</p>
    </div>
  );
}