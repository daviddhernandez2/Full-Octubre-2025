import { useLoaderData } from "react-router-dom";

export async function postLoader({ params }) {
  const { id } = params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  if (!res.ok) {
    // Forzamos error para que lo capture errorElement
    throw new Response("No se pudo cargar el post", { status: res.status });
  }

  const data = await res.json();
  return data; // disponible en useLoaderData()
}

export default function Post() {
  const post = useLoaderData();
  return (
    <article style={{ padding: 24 }}>
      <h1>Post #{post.id}</h1>
      <h2 style={{ marginTop: 8 }}>{post.title}</h2>
      <p style={{ marginTop: 12, lineHeight: 1.6 }}>{post.body}</p>
    </article>
  );
}