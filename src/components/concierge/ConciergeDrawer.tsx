"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useTranslations } from "@/context/LocaleContext";

interface ConciergeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ConciergeDrawer({ isOpen, onClose }: ConciergeDrawerProps) {
  const { t, language } = useTranslations();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: "assistant", content: t("concierge.welcome") }]);
  }, [language, t]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      {
        role: "assistant",
        content: t("concierge.reply"),
      },
    ]);
    setInput("");
  }

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-slate-900/20 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-full flex-col border-l border-slate-200 bg-[#fdfdfc] transition-transform duration-300 ease-out sm:max-w-md ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Verdant Digital Concierge"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <h2 className="font-serif text-sm uppercase tracking-[0.25em] text-slate-900">
            {t("concierge.title")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-600 transition-colors hover:text-slate-900"
            aria-label="Close concierge panel"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-8 text-right text-slate-900"
                    : "mr-8 text-slate-600"
                }`}
              >
                {message.content}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-200 px-6 py-5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t("concierge.placeholder")}
            className="w-full border-b border-slate-300 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-900"
          />
        </form>
      </aside>
    </>
  );
}
