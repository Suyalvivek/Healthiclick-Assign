import GoogleLogin from "../components/Auth/GoogleLogin";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function Login() {
  const { user } = useAuth();

  if (user) return <Navigate to="/chat" />;

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      
      {/* App Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
        Welcome to <span className="text-indigo-600">Diet FAQ Chatbot</span>
      </h1>

      {/* Subtext */}
      <p className="text-gray-500 mb-8 text-center max-w-md">
        Your personalized nutrition & wellness assistant powered by AI.
      </p>

      {/* Login Button */}
      <GoogleLogin />
    </div>
  );
}