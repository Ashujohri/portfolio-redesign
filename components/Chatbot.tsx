"use client";

import { useState, useRef, useEffect } from "react";
import { matchAnswer } from "@/lib/chatMatcher";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hey! Ask me about Ashutosh's experience, stack, or projects.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [messages, loading]);

  function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    // Fully offline — no API call. Just a short artificial delay so the
    // "thinking..." indicator doesn't flash instantly and feels natural.
    const reply = matchAnswer(text);
    window.setTimeout(() => {
      setMessages([...nextMessages, { role: "assistant", content: reply }]);
      setLoading(false);
    }, 300 + Math.random() * 300);
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[200] bg-gold text-onGold font-mono font-bold text-[13px] px-4.5 py-3.5 rounded-full shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] flex items-center gap-2"
      >
        💬 ask about ashutosh
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[200] w-[340px] max-w-[calc(100vw-32px)] h-[440px] bg-surface border border-border rounded-xl flex flex-col overflow-hidden shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between px-4 py-3 bg-surfaceAlt border-b border-border font-mono text-xs">
            <span>&gt; ask_ashutosh.exe</span>
            <button onClick={() => setOpen(false)} className="text-textFaint" aria-label="Close chat">
              ✕
            </button>
          </div>

          <div ref={bodyRef} className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-2.5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`text-[13.5px] leading-snug max-w-[88%] px-3 py-2 rounded-lg ${
                  m.role === "user"
                    ? "bg-goldDim text-goldSoft self-end"
                    : "bg-surfaceAlt text-text self-start"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="font-mono text-xs text-textFaint self-start">thinking...</div>
            )}
          </div>

          <div className="flex border-t border-border">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask something..."
              className="flex-1 bg-transparent px-3.5 py-3 text-[13.5px] outline-none"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="font-mono font-bold text-add px-4 disabled:opacity-40"
            >
              send
            </button>
          </div>
        </div>
      )}
    </>
  );
}