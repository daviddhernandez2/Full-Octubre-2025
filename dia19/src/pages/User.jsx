import { useParams } from "react-router-dom";

export default function User() {
  const { id } = useParams(); // /user/:id
  return (
    <section style={{ padding: 24 }}>
      <h1>User</h1>
      <p>ID de usuario: <strong>{id}</strong></p>
    </section>
  );
}