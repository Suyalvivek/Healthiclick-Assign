import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import ChatWindow from "../components/Chat/ChatWindow";
import MessageInput from "../components/Chat/MessageInput";
import LogoutButton from "../components/Auth/LogoutButton";

import { useAuth } from "../context/AuthContext";
import { fetchAnswer } from "../api/llm";

export default function Chat() {
  const { user, idToken } = useAuth();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  if (!user) return <Navigate to="/" />;

  const handleSend = async (text) => {
    if (isTyping) return; // prevent sending while bot is typing
    setMessages((prev) => [...prev, { text, sender: "user" }]);
    setIsTyping(true);

    try {
      const res = await fetchAnswer(text, idToken);
      setMessages((prev) => [...prev, { text: res.answer, sender: "bot" }]);
    } catch (error) {
      setMessages((prev) => [...prev, { text: "Error from server", sender: "bot" }]);
    }

    setIsTyping(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      
      {/* Header */}
      <div className="bg-indigo-600 px-4 py-3 flex justify-between items-center text-white shadow">
        <div className="flex items-center gap-3">
          <img
            src={user.photoURL}
            className="w-10 h-10 rounded-full border-2 border-white"
          />
          <div className="leading-tight">
            <p className="text-sm opacity-80">Welcome back,</p>
            <p className="font-semibold text-lg">{user.displayName}</p>
          </div>
        </div>
        <LogoutButton />
      </div>

      {/* App Title */}
      <div className="bg-white text-indigo-700 font-semibold text-xl px-4 py-2 border-b">
        Diet FAQ Chatbot
      </div>

      {/* Chat Window */}
      <ChatWindow messages={messages} isTyping={isTyping} />

      {/* Message Input */}
      <MessageInput onSend={handleSend} disabled={isTyping} />
    </div>
  );
}