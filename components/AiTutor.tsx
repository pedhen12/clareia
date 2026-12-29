"use client";

import { useState, useRef, useEffect } from "react";
import { Send, RotateCcw } from "lucide-react";
import { LoadingSpinner } from "./LoadingSpinner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Como resolver frações?",
  "O que foi a Revolução Industrial?",
  "Explique fotossíntese",
  "Dicas para interpretação de texto",
];

export function AiTutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Olá! Sou o tutor do Clareia. Pergunte sobre matemática, português, história, geografia, ciências ou inglês — eu explico passo a passo.",
    },
  ]);
  const [input, setInput] = useState("");
  const [lastUserMessage, setLastUserMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiConfigured, setApiConfigured] = useState(true);
  const [rateLimit, setRateLimit] = useState({ remaining: 10, limit: 10, reset: "" });
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    setLastUserMessage(trimmed);
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      const remaining = response.headers.get("X-RateLimit-Remaining");
      const limit = response.headers.get("X-RateLimit-Limit");
      const reset = response.headers.get("X-RateLimit-Reset");
      if (remaining && limit && reset) {
        setRateLimit({ remaining: parseInt(remaining, 10), limit: parseInt(limit, 10), reset });
      }

      if (response.status === 429) {
        const errorData = await response.json().catch(() => ({}));
        const resetDate = errorData.resetAt ? new Date(errorData.resetAt) : null;
        const resetTime = resetDate ? resetDate.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "em breve";
        setMessages((prev) => [...prev, { role: "assistant", content: `Você atingiu o limite de ${rateLimit.limit} perguntas por hora. Tente novamente às ${resetTime}.` }]);
        return;
      }

      if (response.status === 503) {
        setApiConfigured(false);
        setMessages((prev) => [...prev, { role: "assistant", content: "O tutor de IA não está configurado no momento. Adicione a chave da API Groq (GROQ_API_KEY) para ativar este recurso." }]);
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Falha ao obter resposta");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, data]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [...prev, { role: "assistant", content: error instanceof Error ? error.message : "Ops! O tutor está indisponível no momento. Tente novamente em alguns segundos." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await send(input);
  };

  const last = messages[messages.length - 1];
  const canRetry = !!lastUserMessage && !loading && last?.role === "assistant" && /Ops!|indisponível|Falha/i.test(last.content);

  return (
    <div className="flex flex-col h-full min-h-0">
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 ${message.role === "user" ? "bg-blue-600 text-white rounded-br-md" : "bg-slate-800 border border-white/[0.06] text-slate-100 rounded-bl-md"}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 border border-white/[0.06] text-slate-100 rounded-2xl rounded-bl-md px-4 py-3">
              <LoadingSpinner />
            </div>
          </div>
        )}
      </div>

      {messages.length === 1 && apiConfigured && (
        <div className="mb-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => send(s)} className="text-xs px-3 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] text-slate-300 hover:bg-white/[0.06] hover:text-white transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}

      {apiConfigured ? (
        <>
          {rateLimit.remaining < rateLimit.limit && (
            <div className="mb-2 text-xs text-slate-400 text-right">
              {rateLimit.remaining > 0 ? (
                <span>{rateLimit.remaining} de {rateLimit.limit} perguntas restantes nesta hora</span>
              ) : (
                <span className="text-amber-400">Limite atingido. Aguarde para fazer mais perguntas.</span>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Faça uma pergunta..."
              className="flex-1 bg-slate-900/70 border border-white/[0.1] rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-4 py-3 rounded-xl transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Enviar</span>
            </button>
          </form>

          {canRetry && (
            <button onClick={() => { void send(lastUserMessage); }} className="mt-3 inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm self-start">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Tentar novamente
            </button>
          )}
        </>
      ) : (
        <div className="bg-amber-900/20 border border-amber-700/40 rounded-xl p-4 text-amber-200 text-sm">
          O tutor de IA não está disponível. Configure a chave API Groq (<code className="text-amber-100">GROQ_API_KEY</code>) para usar este recurso.
        </div>
      )}
    </div>
  );
}
