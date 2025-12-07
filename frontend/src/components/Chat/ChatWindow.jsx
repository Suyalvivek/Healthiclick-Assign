import React from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages }) {
  return (
    <div style={{
      flex: 1,
      padding: "20px",
      overflowY: "auto",
      background: "#f9f9f9"
    }}>
      {messages.map((msg, index) => (
        <MessageBubble key={index} text={msg.text} sender={msg.sender} />
      ))}
    </div>
  );
}