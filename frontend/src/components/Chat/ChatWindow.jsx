import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages, isTyping }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
      {messages.map((msg, index) => (
        <MessageBubble key={index} text={msg.text} sender={msg.sender} />
      ))}

      {isTyping && (
        <div className="inline-block bg-gray-200 text-gray-700 px-4 py-2 rounded-lg">
          Bot is typing...
        </div>
      )}

      <div ref={endRef}></div>
    </div>
  );
}