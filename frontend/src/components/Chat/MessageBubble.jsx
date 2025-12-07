export default function MessageBubble({ text, sender }) {
  const isUser = sender === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "8px"
      }}
    >
      <div
        style={{
          maxWidth: "60%",
          padding: "12px",
          borderRadius: "10px",
          background: isUser ? "#4F46E5" : "#E5E7EB",
          color: isUser ? "white" : "black"
        }}
      >
        {text}
      </div>
    </div>
  );
}