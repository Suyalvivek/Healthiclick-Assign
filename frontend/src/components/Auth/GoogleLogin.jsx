import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase/firebase";
import googleLogo from "../../assets/google-logo.png";
export default function GoogleLogin() {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <button
      onClick={handleLogin}
      className="flex items-center gap-3 bg-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg border border-gray-200 transition-all"
    >
      <img
        src={googleLogo}
        className="w-5 h-5"
        alt="Google logo"
      />
      <span className="text-gray-700 font-medium">Sign in with Google</span>
    </button>
  );
}