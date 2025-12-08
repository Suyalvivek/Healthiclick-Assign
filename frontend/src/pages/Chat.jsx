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
    setMessages((prev) => [...prev, { text, sender: "user" }]);
    setIsTyping(true);

    try {
      const res = await fetchAnswer(text, idToken);
      setIsTyping(false);

      setMessages((prev) => [
        ...prev,
        { text: res.answer || "Error from server", sender: "bot" },
      ]);
    } catch (error) {
      console.error(error);
      setIsTyping(false);

      setMessages((prev) => [
        ...prev,
        { text: "Something went wrong!", sender: "bot" },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="w-full bg-indigo-600 text-white py-4 px-6 flex justify-between items-center shadow">
        <h2 className="text-xl font-semibold">Diet Helper Chatbot</h2>
        <LogoutButton />
      </div>

      {/* Chat Window */}
      <ChatWindow messages={messages} isTyping={isTyping} />

      {/* Input */}
      <MessageInput onSend={handleSend} isTyping={isTyping}/>
    </div>
  );
}