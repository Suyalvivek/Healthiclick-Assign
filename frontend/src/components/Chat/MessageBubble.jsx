export default function MessageBubble({ text, sender }) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xl px-4 py-3 rounded-lg shadow 
        ${isUser ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"}`}
      >
        {text}
      </div>
    </div>
  );
}