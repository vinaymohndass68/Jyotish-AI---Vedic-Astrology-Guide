import React, { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { BirthDetails, getAstrologyResponse } from "../lib/gemini";
import { ChatMessage, downloadChatAsPDF } from "../lib/pdf";
import { Send, Download, Sparkles, User, Bot, Loader2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatInterfaceProps {
  birthDetails: BirthDetails;
}

export default function ChatInterface({ birthDetails }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Namaste. I have cast your chart based on your birth details. How may I guide you today through the wisdom of the stars?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: "user",
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const history = messages.map((msg) => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));

      const aiResponse = await getAstrologyResponse(birthDetails, input, history);
      
      const modelMessage: ChatMessage = {
        role: "model",
        text: aiResponse || "I apologize, the stars are momentarily obscured. Please try again.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "I am unable to connect with the celestial energies right now. Please check your connection.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[80vh] max-w-4xl w-full mx-auto bg-white rounded-[32px] shadow-2xl overflow-hidden border border-[#5A5A40]/10">
      {/* Header */}
      <div className="px-8 py-6 bg-[#5A5A40] text-white flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-full">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-lg leading-tight">Jyotish AI</h3>
            <p className="text-xs text-white/70 italic">Vedic Astrology Consultant</p>
          </div>
        </div>
        <button
          onClick={() => downloadChatAsPDF(messages, birthDetails)}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#f5f5f0]/30"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={cn(
              "flex gap-4 max-w-[85%]",
              msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
              msg.role === "user" ? "bg-[#5A5A40] text-white" : "bg-white border border-[#5A5A40]/20 text-[#5A5A40]"
            )}>
              {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={cn(
              "px-6 py-4 rounded-3xl text-sm leading-relaxed",
              msg.role === "user" 
                ? "bg-[#5A5A40] text-white rounded-tr-none" 
                : "bg-white text-[#1a1a1a] shadow-sm border border-[#5A5A40]/10 rounded-tl-none"
            )}>
              <div className="markdown-body">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 mr-auto animate-pulse">
            <div className="w-10 h-10 rounded-full bg-white border border-[#5A5A40]/20 flex items-center justify-center">
              <Loader2 className="w-5 h-5 text-[#5A5A40] animate-spin" />
            </div>
            <div className="px-6 py-4 rounded-3xl bg-white border border-[#5A5A40]/10 text-[#5A5A40]/50 text-sm italic">
              Consulting the celestial charts...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-6 bg-white border-t border-[#5A5A40]/10">
        <div className="relative flex items-center gap-4">
          <input
            type="text"
            placeholder="Ask about your career, health, or relationships..."
            className="flex-1 px-6 py-4 rounded-full bg-[#f5f5f0]/50 border border-[#5A5A40]/20 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 text-[#1a1a1a]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-4 bg-[#5A5A40] text-white rounded-full hover:bg-[#4A4A30] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#5A5A40]/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
