// app/(admin)/Chat/page.tsx

"use client"; // 👈 Obligatoire pour utiliser les hooks d'état (useState)

import { useState } from "react";
import React from 'react'; // Ajouté pour le typage React.FormEvent

// 1. Définir l'interface pour un message (Résout les erreurs 2345 et 2339)
interface ChatMessage {
  sender: 'user' | 'bot'; // 'user' ou 'bot'
  text: string;
}

export default function Chat() {
  // 2. Typer explicitement le useState avec ChatMessage[]
  const [messages, setMessages] = useState<ChatMessage[]>([]); // historique des messages
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 3. Typer explicitement le paramètre 'e' (Résout l'erreur 7006)
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const currentInput = input.trim();
    setInput(""); // Effacer l'input immédiatement

    // Ajouter le message utilisateur
    const userMsg: ChatMessage = { sender: "user", text: currentInput };
    setMessages((prev) => [...prev, userMsg]); // Les types sont maintenant corrects
    setLoading(true);

    // Envoyer le message au backend
    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentInput, // Utiliser la valeur capturée, pas l'état vide
          // Typer l'historique en mappant vers le format requis par le backend
          history: messages.map((m) => ({ 
            role: m.sender === "user" ? "user" : "assistant",
            content: m.text,
          })),
        }),
      });
      
      const data = await res.json();
      const botMsg: ChatMessage = { sender: "bot", text: data.reply };
      setMessages((prev) => [...prev, botMsg]); // Les types sont maintenant corrects
    } catch (error) {
      const errorMsg: ChatMessage = { sender: "bot", text: "Erreur serveur lors de la communication." };
      setMessages((prev) => [...prev, errorMsg]);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-5">
      <h1 className="text-2xl font-bold mb-4">Chatbot AirGuard</h1>

      {/* Zone Questions / Réponses */}
      <div className="border rounded p-3 h-96 overflow-y-auto mb-4 bg-gray-50 flex flex-col gap-2">
        {messages.length === 0 && <p className="text-gray-400">Aucune question pour le moment…</p>}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`${
              // 4. Les propriétés 'sender' et 'text' sont maintenant reconnues (Résout l'erreur 2339 dans le JSX)
              msg.sender === "user" ? "self-end" : "self-start"
            } max-w-[80%]`}
          >
            <div
              className={`px-3 py-2 rounded-lg inline-block ${
                msg.sender === "user"
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && <div className="italic text-gray-500">L'IA est en train de répondre…</div>}
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          placeholder="Posez votre question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded" disabled={loading}>
          {loading ? "Envoi..." : "Envoyer"}
        </button>
      </form>
    </div>
  );
}