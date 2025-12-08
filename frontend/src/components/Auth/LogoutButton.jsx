import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";

export default function LogoutButton() {
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 px-4 py-2 rounded-lg text-white hover:bg-red-600 transition"
    >
      Logout
    </button>
  );
}