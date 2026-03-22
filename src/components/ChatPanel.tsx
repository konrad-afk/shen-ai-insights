import { useState, useRef, useEffect } from "react";

interface ChatMessage {
  id: number;
  from: "user" | "team";
  text: string;
  time: string;
}

const initialMessages: ChatMessage[] = [
  { id: 1, from: "team", text: "Hey! 👋 Welcome to Shen AI. How can we help you today?", time: "now" },
];

const quickReplies = [
  "How do I integrate the SDK?",
  "I need help with scan errors",
  "Can I upgrade my plan?",
  "Book a technical call",
];

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), from: "user", text, time: "now" }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, from: "team", text: getAutoReply(text), time: "now" }]);
    }, 1200);
  };

  const getAutoReply = (msg: string): string => {
    const lower = msg.toLowerCase();
    if (lower.includes("sdk") || lower.includes("integrate")) return "Great question! Check out our SDK quickstart at developer.shen.ai. Need help with a specific platform?";
    if (lower.includes("error") || lower.includes("scan")) return "Sorry to hear that! Can you share the error code? Common ones are POOR_LIGHTING and FACE_NOT_FOUND.";
    if (lower.includes("upgrade") || lower.includes("plan")) return "You can upgrade anytime from the Billing page. Want me to walk you through the plans?";
    if (lower.includes("call") || lower.includes("book")) return "Sure! You can book a 30-min technical call. Our engineers are available Mon–Fri.";
    return "Thanks for reaching out! A team member will get back to you shortly.";
  };

  return (
    <div className={`fixed top-0 right-0 h-screen w-[380px] bg-card border-l border-border z-50 flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: "#2f981e", color: "white" }}>S</div>
          <div>
            <div className="text-[14px] font-semibold">New chat</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all text-[14px]">+</button>
          <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all text-[14px]">✕</button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-[13px] leading-relaxed ${
              msg.from === "user"
                ? "bg-foreground text-background rounded-br-md"
                : "bg-muted text-foreground rounded-bl-md"
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick replies */}
      {messages.length <= 2 && (
        <div className="px-5 pb-3 flex flex-wrap gap-1.5">
          {quickReplies.map((qr) => (
            <button key={qr} onClick={() => sendMessage(qr)} className="text-[11px] px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
              {qr}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Ask anything..."
            className="shen-input text-[13px] flex-1"
          />
          <button onClick={() => sendMessage(input)} className="w-9 h-9 rounded-xl flex items-center justify-center text-[14px] transition-all hover:opacity-80" style={{ backgroundColor: "#c7ffbe" }}>
            ↑
          </button>
        </div>
      </div>
    </div>
  );
}
