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

  // Redirect to login if user is not authenticated
  if (!user) return <Navigate to="/" />;

  const handleSend = async (text) => {
    // Add user message
    setMessages((prev) => [...prev, { text, sender: "user" }]);

    try {
        console.log("Calling backend with:", text, idToken);
      // Fetch bot response from backend
      const res = await fetchAnswer(text, idToken);

      setMessages((prev) => [
        ...prev,
        { text: res.answer || "Error from server", sender: "bot" },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { text: "Something went wrong!", sender: "bot" },
      ]);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#f3f4f6",
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          background: "#4F46E5",
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
        }}
      >
        <h2 style={{ margin: 0 }}>Diet Helper Chatbot</h2>
        <LogoutButton />
      </div>

      {/* Chat Messages Window */}
      <ChatWindow messages={messages} />

      {/* Input Area */}
      <MessageInput onSend={handleSend} />
    </div>
  );
}