import React, { useState } from "react";

export default function MessageInput({ onSend }) {
  const [msg, setMsg] = useState("");

  const send = () => {
    if (!msg.trim()) return;
    onSend(msg);
    setMsg("");
  };

  return (
    <div style={{
      display: "flex",
      padding: "10px",
      borderTop: "1px solid #ddd"
    }}>
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Ask something..."
        style={{
          flex: 1,
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />
      <button
        onClick={send}
        style={{
          marginLeft: "10px",
          padding: "12px 18px",
          background: "#4F46E5",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Send
      </button>
    </div>
  );
}