import { useState } from "react";
import axios from "axios";
import ChatHeader from "../components/ChatHeader";
import ChatMessages from "../components/ChatMessages";
import ChatInput from "../components/ChatInput";

const BACKEND_URL = "http://localhost:7888/ask/question/now";
const API_KEY = "AIzaSyBsNxX-_CadGDAIPKRfA1iNuGyfydMRYuU";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi 👋 I am Gemini. Ask me anything!" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: input },
      { role: "ai", text: "Typing..." },
    ]);

    const payload = { question: input };
    setInput("");

    try {
      const response = await axios.post(
        `${BACKEND_URL}?key=${API_KEY}`,
        payload
      );
      const data = response.data;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.role === "ai" && msg.text === "Typing..."
            ? { ...msg, text: data }
            : msg
        )
      );
    } catch (err) {
      console.error(err);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.role === "ai" && msg.text === "Typing..."
            ? { ...msg, text: "Failed to get response!" }
            : msg
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl h-[90vh] bg-gray-800 rounded-2xl shadow-xl flex flex-col">
        <ChatHeader />
        <ChatMessages messages={messages} />
        <ChatInput
          input={input}
          setInput={setInput}
          sendMessage={sendMessage}
        />
      </div>
    </div>
  );
}
