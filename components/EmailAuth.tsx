"use client";

import { createClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase-env";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, ArrowLeft } from "lucide-react";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default function EmailAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage("Login realizado com sucesso! Redirecionando...");
        setTimeout(() => { router.push("/"); router.refresh(); }, 800);
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name } },
        });
        if (error) throw error;
        setMessage("Conta criada! Verifique seu email para confirmar o cadastro.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erro ao processar. Tente novamente.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-slate-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar para a home
        </Link>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Conta</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
              {isLogin ? "Entrar no Clareia" : "Criar sua conta"}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {isLogin ? "Acesse seu progresso e continue estudando." : "Salve seu progresso e estude em qualquer lugar."}
            </p>
          </div>

          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-slate-900/70 border border-white/[0.06]">
            <button
              type="button"
              onClick={() => { setIsLogin(true); setError(""); setMessage(""); }}
              className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${isLogin ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => { setIsLogin(false); setError(""); setMessage(""); }}
              className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${!isLogin ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
            >
              Criar conta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" aria-hidden="true" />
                  <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required={!isLogin} className="w-full bg-slate-900/70 border border-white/[0.1] rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60" placeholder="Seu nome" />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" aria-hidden="true" />
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-slate-900/70 border border-white/[0.1] rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60" placeholder="seu@email.com" />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" aria-hidden="true" />
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="w-full bg-slate-900/70 border border-white/[0.1] rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60" placeholder="••••••••" />
              </div>
              {!isLogin && <p className="mt-2 text-xs text-slate-500">Mínimo de 6 caracteres.</p>}
            </div>

            {error && <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-200 text-sm">{error}</div>}
            {message && <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 text-emerald-200 text-sm">{message}</div>}

            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-xl transition-colors">
              {loading ? "Aguarde..." : isLogin ? "Entrar" : "Criar conta"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isLogin ? (
              <>Não tem conta? <button type="button" onClick={() => setIsLogin(false)} className="text-blue-400 hover:text-blue-300">Cadastre-se</button></>
            ) : (
              <>Já tem conta? <button type="button" onClick={() => setIsLogin(true)} className="text-blue-400 hover:text-blue-300">Entrar</button></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
