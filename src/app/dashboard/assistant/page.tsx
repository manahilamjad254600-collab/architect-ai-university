"use client";

import { useState } from "react";
import { Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  text: string;
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "👋 Welcome to ArchitectAI! Ask me anything about Artificial Intelligence, Machine Learning, or your courses.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentInput,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.reply || "AI request failed");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "I couldn't generate a response.",
        },
      ]);
    } catch (error) {
      console.error("Assistant error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ AI service error. Please check the server or Gemini API configuration.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto flex min-h-[80vh] max-w-5xl flex-col">

        <h1 className="mb-6 text-4xl font-bold">
          🤖 ArchitectAI Assistant
        </h1>

        <div className="flex-1 overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <div className="space-y-6">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`flex max-w-[80%] gap-3 rounded-2xl p-4 ${
                    message.role === "user"
                      ? "bg-cyan-600"
                      : "bg-slate-800"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <Bot className="mt-1 h-5 w-5 text-cyan-400" />
                  ) : (
                    <User className="mt-1 h-5 w-5" />
                  )}

                  <p className="whitespace-pre-wrap">
                    {message.text}
                  </p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="text-slate-400">
                AI is thinking...
              </div>
            )}

          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask anything about AI..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-5 py-4 outline-none focus:border-cyan-500"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className="rounded-xl bg-cyan-500 px-6 text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
          >
            <Send />
          </button>
        </div>

      </div>
    </main>
  );
}

