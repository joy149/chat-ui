import { useState, useRef, useEffect } from "react";
import { MessageInput } from "./MessageInput";
import { MessageList } from "./MessageList";
import type { Message } from "../types/message";
// using web crypto API instead of the 'uuid' package


export const ChatWindow = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);
    const handleSend = (text : string) => {
        if (!text.trim()) return;

        const newMessage: Message = {
            id: crypto.randomUUID(),
            text,
            sender: 'user',
            timestamp: new Date().toISOString(),
        };

    setMessages((prev) => [...prev, newMessage]);

    // Call backend API to get the bot response. Assumes a POST /api/chat
    // that accepts JSON { message: string } and returns JSON like
    // { reply: string } or { message: string } (or a plain string).
          // Insert a temporary loading message (so UI shows a typing bubble)
          const loadingId = crypto.randomUUID();
          const loadingMessage: Message = {
            id: loadingId,
            text: "...",
            sender: "bot",
            timestamp: new Date().toISOString(),
          };
          setMessages((prev) => [...prev, loadingMessage]);

          (async () => {
            try {
              const url = `http://localhost:8080/ai/generate?message=${encodeURIComponent(
                text
              )}`;
              const resp = await fetch(url, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
              });

        if (!resp.ok) {
          throw new Error(`Server responded with ${resp.status}`);
        }

        const data = await resp.json();
        const botText = data? data.generation : "Sorry, I didn't get that.";

        const botMessage: Message = {
          id: crypto.randomUUID(),
          text: botText,
          sender: "bot",
          timestamp: new Date().toISOString(),
        };

                // Replace the loading message with the bot response
                setMessages((prev) => prev.map((m) => (m.id === loadingId ? botMessage : m)));
      } catch (error) {
        console.error("Failed to fetch bot response:", error);
        const botMessage: Message = {
          id: crypto.randomUUID(),
          text: "Sorry — I couldn't reach the server. Please try again.",
          sender: "bot",
          timestamp: new Date().toISOString(),
        };
                // Replace loading with the error message
                setMessages((prev) => prev.map((m) => (m.id === loadingId ? botMessage : m)));
      }
    })();
    };


    return (
    <div className="flex flex-col h-screen bg-gray-800">
      <header className="bg-black text-white p-4 text-lg font-semibold">
        Ask Ollama
      </header>

      <div ref={containerRef} className="flex-1 overflow-y-auto p-4">
        <MessageList messages={messages} />
      </div>

      {/* Auto-scroll handled via useEffect in component body */}

      <div className="p-4 border-t bg-white">
        <MessageInput onSendMessage={handleSend} />
      </div>
    </div>
    );
}