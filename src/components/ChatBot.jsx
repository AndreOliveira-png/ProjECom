import React, { useState } from "react";
import axios from "axios";
import Fab from "@mui/material/Fab";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import CloseIcon from "@mui/icons-material/Close";
import "../styles/chatBot.css";

// Botão para fechar o chat
const IconCloseChat = ({ onClick }) => (
  <Fab
    aria-label="CloseChat"
    onClick={onClick}
    className="buttonCloseChat"
    size="small"
  >
    <CloseIcon fontSize="medium" />
  </Fab>
);

// Botão para abrir o chat
const IconChat = ({ onClick }) => (
  <Fab aria-label="ContactSupport" onClick={onClick} className="buttonOpenChat">
    <ContactSupportIcon fontSize="large" />
  </Fab>
);

// Componente principal
const ChatBot = () => {
  const [messages, setMessages] = useState([
    { text: "Olá! Sou a IA da loja. Pergunte algo!", from: "bot" },
  ]);
  const [visibility, setVisibility] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, from: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: input,
      });

      setMessages((prev) => [
        ...prev,
        { text: res.data.reply.trim(), from: "bot" },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "Erro ao se comunicar com a IA.", from: "bot" },
      ]);
    }

    setLoading(false);
  };

  const handleInputKey = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return visibility ? (
    <div className="chatbot">
      <IconCloseChat onClick={() => setVisibility(false)} />
      <div className="messages">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${msg.from === "bot" ? "bot" : "user"}`}
          >
            {msg.text}
          </div>
        ))}
        {loading && <div className="message bot">Digitando...</div>}
      </div>
      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleInputKey}
          placeholder="Digite sua mensagem..."
        />
        <button onClick={handleSend}>Enviar</button>
      </div>
    </div>
  ) : (
    <IconChat onClick={() => setVisibility(true)} />
  );
};

export default ChatBot;
