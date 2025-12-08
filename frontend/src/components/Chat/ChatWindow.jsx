import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages, isTyping }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-white">
      {messages.map((msg, index) => (
        <MessageBubble key={index} text={msg.text} sender={msg.sender} />
      ))}

      {isTyping && (
        <div className="px-4 py-2 bg-gray-200 rounded-lg inline-block text-gray-700 animate-pulse">
          Bot is typing…
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
}