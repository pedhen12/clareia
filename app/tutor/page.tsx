"use client";

import { Bot } from "lucide-react";
import { AiTutor } from "@/components/AiTutor";

export default function TutorPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-8 h-[calc(100vh-73px)] min-h-[640px] flex flex-col">
        <div className="mb-6 flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-300">
            <Bot className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Inteligência artificial</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Tutor de IA</h1>
            <p className="mt-2 text-slate-400">Tire dúvidas sobre qualquer matéria. Respostas diretas, no seu ritmo.</p>
          </div>
        </div>

        <div className="flex-1 min-h-0 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-6">
          <AiTutor />
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Dica: pergunte algo específico, como “explique frações com um exemplo do dia a dia”.
        </p>
      </div>
    </div>
  );
}
