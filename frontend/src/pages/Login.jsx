import GoogleLogin from "../components/Auth/GoogleLogin";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function Login() {
  const { user } = useAuth();

  if (user) return <Navigate to="/chat" />;

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Welcome to Diet Helper Chatbot
      </h1>
      <GoogleLogin />
    </div>
  );
}