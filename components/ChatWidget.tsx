"use client";

import { Bot, MessageCircle, Send, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { copy, Locale } from "@/lib/content";

type Message = {
  role: "assistant" | "user";
  content: string;
};

function welcomeMessage(locale: Locale) {
  return locale === "en"
    ? "Hi, I can answer wholesale questions about MOQ, OEM packaging, lead time, and sample requests."
    : "你好，我可以回答 MOQ、OEM 包装、交期、样品等批发问题。";
}

export default function ChatWidget({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: welcomeMessage(locale)
    }
  ]);
  const [loading, setLoading] = useState(false);
  const t = copy[locale];

  useEffect(() => {
    setMessages((current) => {
      if (current.length > 1) return current;
      return [{ role: "assistant", content: welcomeMessage(locale) }];
    });
  }, [locale]);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem("chat") as HTMLInputElement;
    const text = input.value.trim();
    if (!text) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    input.value = "";
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, locale })
    });
    const data = (await response.json()) as { reply: string };
    setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    setLoading(false);
  }

  return (
    <div className="chat-root">
      {open && (
        <section className="chat-panel" aria-label={t.chatTitle}>
          <header>
            <span>
              <Bot size={18} />
              {t.chatTitle}
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </header>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <p key={`${message.role}-${index}`} className={message.role}>
                {message.content}
              </p>
            ))}
            {loading && <p className="assistant">...</p>}
          </div>
          <form onSubmit={sendMessage}>
            <input name="chat" placeholder={t.chatPlaceholder} />
            <button type="submit" aria-label={t.chatSend}>
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button className="chat-toggle" type="button" onClick={() => setOpen(!open)} aria-label={t.chatTitle}>
        <MessageCircle size={22} />
      </button>
    </div>
  );
}
