import GoogleLogin from "../components/Auth/GoogleLogin";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function Login() {
  const { user } = useAuth();

  if (user) return <Navigate to="/chat" />;

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <h1>Welcome to Diet Helper Chatbot</h1>
      <GoogleLogin />
    </div>
  );
}