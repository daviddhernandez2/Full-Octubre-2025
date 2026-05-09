import { useState, useRef, useEffect } from "react";
import "./LiveChat.css";

function LiveChat() {
  const [messages, setMessages] = useState([
    { id: 1, author: "system", text: "Bienvenido al chat de prueba 👋" },
    {
      id: 2,
      author: "system",
      text: "Escribe un mensaje abajo y se añadirá a la conversación.",
    },
  ]);

  const chatRef = useRef(null);
  const inputRef = useRef(null);

  // Ref para evitar re-renderizaciones: solo indica si debemos auto-scroll
  const autoScrollRef = useRef(true);

  // Scroll automático al final cuando se agregan mensajes
  useEffect(() => {
    if (!chatRef.current) return;

    if (autoScrollRef.current) {
      const el = chatRef.current;
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleScroll = (event) => {
    const el = event.currentTarget;
    const distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;

    // Si el usuario está casi abajo, activamos auto-scroll
    autoScrollRef.current = distanceToBottom < 10;
  };

  const handleSend = (event) => {
    event.preventDefault();
    if (!inputRef.current) return;

    const value = inputRef.current.value.trim();
    if (!value) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        author: "user",
        text: value,
      },
    ]);

    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <div className="chat-card">
      <h3 className="chat-card__title">6. Chat en vivo con scroll automático</h3>
      <p className="chat-card__description">
        Cada vez que envías un mensaje, el chat baja automáticamente al último,
        usando <code>useRef</code> para controlar el scroll sin re-renderizar
        más de la cuenta.
      </p>

      <div
        ref={chatRef}
        className="chat-window"
        onScroll={handleScroll}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message ${
              msg.author === "user"
                ? "chat-message--user"
                : "chat-message--system"
            }`}
          >
            <div className="chat-message__bubble">
              <span className="chat-message__text">{msg.text}</span>
            </div>
          </div>
        ))}
      </div>

      <form className="chat-form" onSubmit={handleSend}>
        <input
          ref={inputRef}
          type="text"
          className="chat-form__input"
          placeholder="Escribe un mensaje..."
        />
        <button type="submit" className="chat-form__button">
          Enviar
        </button>
      </form>
    </div>
  );
}

export default LiveChat;