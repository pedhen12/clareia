"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");

  const handleStart = () => {
    if (!name || !grade) {
      alert("Por favor, preencha seu nome e série.");
      return;
    }
    const profile = { name, grade, createdAt: Date.now() };
    localStorage.setItem("user_profile", JSON.stringify(profile));
    router.push("/");
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-slate-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
        <div className="mb-8">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-300 mb-4">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Bem-vindo</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Vamos começar</h1>
          <p className="mt-2 text-slate-400">Personalize sua experiência em poucos segundos.</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Qual é o seu nome?</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome"
              className="w-full px-4 py-3 bg-slate-900/70 border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Qual é a sua série?</label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full px-4 py-3 bg-slate-900/70 border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/60 transition-all"
            >
              <option value="">Selecione sua série</option>
              <option value="6">6º ano</option>
              <option value="7">7º ano</option>
              <option value="8">8º ano</option>
              <option value="9">9º ano</option>
            </select>
          </div>

          <button onClick={handleStart} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl transition-colors">
            Começar a estudar
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">Plataforma educacional gratuita para estudantes do ensino fundamental.</p>
      </div>
    </div>
  );
}
