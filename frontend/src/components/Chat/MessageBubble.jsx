export default function MessageBubble({ text, sender }) {
  const isUser = sender === "user";

  return (
    <div className={`flex mb-2 ${isUser ? "justify-end" : "justify-start"}`}>
      <p
        className={`
          max-w-[70%] px-4 py-2 rounded-lg 
          ${isUser ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"}
        `}
      >
        {text}
      </p>
    </div>
  );
}