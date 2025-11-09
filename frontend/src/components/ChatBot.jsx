import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Send, Bot, UserRound } from "lucide-react";

export default function ChatBot({ notes }) {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hi! Ask me anything about your notes." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const scrollToBottom = () => endRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages, loading]);

  const send = async () => {
    const question = input.trim();
    if (!question) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: question }]);
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/api/chat", { question, notes });
      const answer = res.data?.answer || "I couldn't find an answer.";
      setMessages((m) => [...m, { role: "ai", content: answer }]);
    } catch {
      setMessages((m) => [...m, { role: "ai", content: "Something went wrong." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-red-900 bg-black/70 p-6 shadow-lg flex flex-col h-[70vh]">
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm
              ${m.role === "user"
                ? "bg-red-700 text-white rounded-br-sm"
                : "bg-red-950 text-gray-200 rounded-bl-sm"}`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-gray-400 text-sm flex items-center gap-2">
            <Bot size={16} /> Gemini is typing…
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={2}
          placeholder="Ask your question..."
          className="flex-1 rounded-xl bg-black border border-red-900 text-gray-200 p-3 outline-none"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="rounded-xl px-4 py-2 bg-red-700 hover:bg-red-600 text-white disabled:opacity-60"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}




