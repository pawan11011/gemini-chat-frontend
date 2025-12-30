import React from "react";
import sendIcon from "../assets/send-icon.svg";

export default function ChatInput({ input, setInput, sendMessage }) {
  return (
    <div className="p-4 border-t border-gray-700 flex gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Type your message..."
        className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={sendMessage}
        className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full flex items-center justify-center transition"
      >
        <img src={sendIcon} alt="Send" className="h-5 w-5" />
      </button>
    </div>
  );
}
