"use client";
import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    const botMsg = { sender: "bot", text: data.reply };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div>
      {/* Bouton flottant */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 bg-green-600 text-white p-4 rounded-full shadow-xl"
      >
        💬
      </button>

      {/* Fenêtre du chatbot */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 w-80 bg-white border rounded-xl shadow-xl p-3">
          <div className="h-64 overflow-y-auto mb-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`my-2 ${
                  m.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                <span
                  className={`px-3 py-2 rounded-lg inline-block ${
                    m.sender === "user"
                      ? "bg-green-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {m.text}
                </span>
              </div>
            ))}

            {loading && (
              <div className="text-left text-gray-500 italic">L'IA écrit…</div>
            )}
          </div>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Écrire ici…"
            className="border w-full rounded-md px-2 py-1"
          />

          <button
            onClick={handleSend}
            className="mt-2 w-full bg-green-600 text-white py-2 rounded-md"
          >
            Envoyer
          </button>
        </div>
      )}
    </div>
  );
}
