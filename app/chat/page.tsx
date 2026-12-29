"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ChatRoom from "@/components/chat/ChatRoom";
import { MessageCircle, Users, Sparkles, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase-client";

export default function ChatPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
      setIsLoading(false);
    };
    checkAuth();
  }, [supabase]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-blue-500 border-t-transparent mx-auto mb-4" />
          <p className="text-slate-400">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 text-center">
          <div className="bg-blue-500/10 border border-blue-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-blue-300" />
          </div>
          <h2 className="text-2xl font-semibold text-white mb-3">Acesso restrito</h2>
          <p className="text-slate-400 mb-6">O chat é exclusivo para estudantes cadastrados. Entre para conversar com a comunidade.</p>
          <button onClick={() => router.push("/login")} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            Fazer login
          </button>
          <button onClick={() => router.push("/login")} className="w-full mt-3 border border-white/[0.1] text-slate-200 font-medium py-3 px-6 rounded-xl hover:bg-white/[0.04] transition-colors">
            Criar conta grátis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Comunidade</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Chat da comunidade</h1>
          <p className="mt-2 text-slate-400 max-w-2xl">Conecte-se com outros estudantes, tire dúvidas e estude junto.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {[
            { icon: MessageCircle, title: "Tempo real", desc: "Mensagens instantâneas", color: "text-blue-300 bg-blue-500/10 border-blue-500/20" },
            { icon: Users, title: "Comunidade", desc: "Estudantes ajudando estudantes", color: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20" },
            { icon: Sparkles, title: "Colaboração", desc: "Tire dúvidas e compartilhe", color: "text-violet-300 bg-violet-500/10 border-violet-500/20" },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg border ${color}`}><Icon className="w-5 h-5" /></div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{title}</h3>
                  <p className="text-xs text-slate-400">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
          <ChatRoom />
        </div>

        <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <h3 className="font-semibold text-white mb-3">Regras da comunidade</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">•</span><span>Seja respeitoso com todos os colegas.</span></li>
            <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">•</span><span>Compartilhe dúvidas e materiais de estudo.</span></li>
            <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">•</span><span>Ajude outros estudantes quando possível.</span></li>
            <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">•</span><span>Não compartilhe spam, links suspeitos ou conteúdo ofensivo.</span></li>
            <li className="flex items-start gap-2"><span className="text-red-400 mt-0.5">•</span><span>Não divulgue informações pessoais sensíveis.</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
