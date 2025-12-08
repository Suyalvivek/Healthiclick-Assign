import React, { useState } from "react";

export default function MessageInput({ onSend, isTyping }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim() || isTyping) return; // prevent sending during typing
    onSend(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !isTyping) {
      handleSend();
    }
  };

  return (
    <div className="flex items-center p-4 bg-white border-t">
      <input
        type="text"
        placeholder={isTyping ? "Bot is typing..." : "Ask something..."}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isTyping}
        className={`flex-1 p-3 rounded-lg border outline-none 
          ${isTyping ? "bg-gray-200 cursor-not-allowed" : "bg-white"}`}
      />

      <button
        onClick={handleSend}
        disabled={isTyping}
        className={`ml-3 px-5 py-2 rounded-lg text-white 
          ${isTyping ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
      >
        Send
      </button>
    </div>
  );
}