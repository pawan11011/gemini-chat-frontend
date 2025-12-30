import React from "react";
import geminiLogo from "../assets/gemini-logo.svg";

export default function ChatHeader() {
  return (
    <div className="flex items-center gap-2 p-4 border-b border-gray-700">
      <img src={geminiLogo} alt="Gemini Logo" className="h-10 w-10" />
      <h1 className="text-white font-bold text-xl">Gemini Chat 🚀</h1>
    </div>
  );
}
