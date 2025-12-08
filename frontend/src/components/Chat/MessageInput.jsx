import { useState } from "react";

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex items-center p-4 bg-gray-100 border-t">
      <input
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={disabled ? "Bot is typing..." : "Ask something..."}
        disabled={disabled}
      />

      <button
        onClick={handleSubmit}
        disabled={disabled}
        className="ml-3 px-5 py-2 bg-indigo-600 text-white rounded-lg shadow disabled:bg-indigo-300"
      >
        Send
      </button>
    </div>
  );
}