import React, { useEffect, useRef } from "react";
import aiAvatar from "../assets/ai-avatar.svg";
import userAvatar from "../assets/user-avatar.svg";

export default function ChatMessages({ messages }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`flex items-start gap-2 ${
            msg.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          {msg.role === "ai" && (
            <img src={aiAvatar} className="h-8 w-8 rounded-full" alt="AI" />
          )}
          <div
            className={`max-w-[75%] px-4 py-2 rounded-xl text-sm leading-relaxed ${
              msg.role === "user"
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-gray-700 text-gray-200 rounded-bl-none"
            }`}
          >
            {msg.text}
          </div>
          {msg.role === "user" && (
            <img src={userAvatar} className="h-8 w-8 rounded-full" alt="User" />
          )}
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}
