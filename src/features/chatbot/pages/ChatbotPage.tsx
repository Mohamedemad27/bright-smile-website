import { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { ArrowLeft, Send, Bot, User } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import { chatbotApi } from "@/features/chatbot/api/chatbot-api";

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
}

/* ───── Message Bubble ───── */

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={[
        "flex gap-2 max-w-[85%]",
        isUser ? "self-end flex-row-reverse" : "self-start",
      ].join(" ")}
    >
      {/* Avatar */}
      <div
        className={[
          "flex items-center justify-center w-8 h-8 rounded-full shrink-0",
          isUser ? "bg-gradient-primary text-white" : "bg-primary-50 text-primary",
        ].join(" ")}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>

      {/* Bubble */}
      <div
        className={[
          "px-4 py-3 rounded-2xl text-sm leading-relaxed",
          isUser
            ? "bg-gradient-primary text-white rounded-br-md"
            : "bg-surface border border-border-default text-text-primary rounded-bl-md",
        ].join(" ")}
      >
        {message.text}
      </div>
    </div>
  );
}

/* ───── Loading Dots ───── */

function LoadingDots() {
  return (
    <div className="flex gap-2 max-w-[85%] self-start">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-50 text-primary shrink-0">
        <Bot size={14} />
      </div>
      <div className="flex items-center gap-1 px-4 py-3 rounded-2xl rounded-bl-md bg-surface border border-border-default">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ───── Main Page ───── */

export default function ChatbotPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: t("chatbot.welcome"),
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sendMessage = useMutation({
    mutationFn: (message: string) => chatbotApi.sendMessage(message),
  });

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, sendMessage.isPending, scrollToBottom]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || sendMessage.isPending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    sendMessage.mutate(trimmed, {
      onSuccess: (data) => {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: "bot",
          text: data.response,
        };
        setMessages((prev) => [...prev, botMsg]);
      },
      onError: () => {
        const errorMsg: ChatMessage = {
          id: `bot-error-${Date.now()}`,
          role: "bot",
          text: t("chatbot.error"),
        };
        setMessages((prev) => [...prev, errorMsg]);
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-2rem)] max-h-[calc(100dvh-2rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-border-default shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-default hover:bg-muted transition-colors cursor-pointer"
          aria-label={t("common.back")}
        >
          <ArrowLeft size={20} className="text-text-primary" />
        </button>
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50 text-primary shrink-0">
            <Bot size={20} />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="text-base font-bold font-heading text-text-primary truncate">
              {t("chatbot.title")}
            </h1>
            <p className="text-xs text-text-secondary truncate">
              {t("chatbot.subtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Messages list */}
      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3 min-h-0">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {sendMessage.isPending && <LoadingDots />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="shrink-0 pt-3 border-t border-border-default">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("chatbot.placeholder")}
            className="flex-1 h-12 px-4 rounded-2xl border border-border-default bg-surface text-text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || sendMessage.isPending}
            className={[
              "flex items-center justify-center w-12 h-12 rounded-2xl transition-all shrink-0 cursor-pointer",
              input.trim() && !sendMessage.isPending
                ? "bg-gradient-primary text-white shadow-button hover:brightness-110"
                : "bg-muted text-muted-foreground cursor-not-allowed",
            ].join(" ")}
            aria-label={t("chatbot.send")}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
