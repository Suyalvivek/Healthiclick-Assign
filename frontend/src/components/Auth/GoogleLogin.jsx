import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase/firebase";


export default function GoogleLogin() {
  const login = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      console.log(response);
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <button
      onClick={login}
      style={{
        padding: "12px 18px",
        borderRadius: "8px",
        background: "#4285F4",
        color: "white",
        border: "none",
        cursor: "pointer",
        fontSize: "16px"
      }}
    >
      Sign in with Google
    </button>
  );
}