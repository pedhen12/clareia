"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/ProgressBar";
import { useProfile } from "@/hooks/useProfile";
import { useCompletedLessons } from "@/hooks/useCompletedLessons";
import { data } from "@/lib/data";
import { SUBJECT_INFO, SUBJECT_ORDER } from "@/lib/subject-meta";
import { pickRandomLessonPath } from "@/lib/random-lesson";

export default function Home() {
  const router = useRouter();
  const { profile } = useProfile();
  const { completedLessons } = useCompletedLessons();
  const [lastLesson, setLastLesson] = useState("");
  const [lastLessonTitle, setLastLessonTitle] = useState("");
  const [surpriseHref, setSurpriseHref] = useState<string | null>(null);

  useEffect(() => {
    const userProfile = localStorage.getItem("user_profile");
    if (!userProfile) {
      router.push("/onboarding");
      return;
    }
    setLastLesson(localStorage.getItem("last_lesson") || "");
    setLastLessonTitle(localStorage.getItem("last_lesson_title") || "");
    setSurpriseHref(pickRandomLessonPath());
  }, [router]);

  const subjects = SUBJECT_ORDER;

  const totalLessons = useMemo(
    () => data.reduce((sum, block) => sum + block.lessons.length, 0),
    []
  );

  return (
    <>
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 animate-fade-in">
            Bem-vindo ao Clareia ✨
          </h1>
          <p className="text-xl sm:text-2xl text-blue-50 mb-12 max-w-3xl mx-auto">
            Aprenda de forma interativa com aulas em vídeo, quizzes e um tutor de IA inteligente
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/subjects"
              className="inline-block bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              🚀 Começar a Estudar
            </Link>
            <Link
              href="/tutor"
              className="inline-block bg-blue-700 text-white font-bold py-4 px-8 rounded-lg hover:bg-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl text-lg border-2 border-white"
            >
              🤖 Falar com o Tutor
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-slate-900 border-y border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><p className="text-3xl font-bold text-blue-400">{totalLessons}+</p><p className="text-slate-400 text-sm">Aulas</p></div>
          <div><p className="text-3xl font-bold text-green-400">{subjects.length}</p><p className="text-slate-400 text-sm">Matérias</p></div>
          <div><p className="text-3xl font-bold text-purple-400">4</p><p className="text-slate-400 text-sm">Séries</p></div>
          <div><p className="text-3xl font-bold text-yellow-400">24/7</p><p className="text-slate-400 text-sm">Tutor de IA</p></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <ProgressBar />

        <div className="mb-6 mt-2 grid gap-3 sm:grid-cols-2">
          <Link
            href="/search"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-600 bg-slate-800/60 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-500/50 hover:text-white"
          >
            <span>
              <strong className="text-white">🔍 Busca rápida:</strong> ache qualquer aula por tema ou matéria. Atalhos{" "}
              <kbd className="rounded border border-slate-600 bg-slate-900 px-1 font-mono text-[10px]">⌘K</kbd>
              , <kbd className="rounded border border-slate-600 bg-slate-900 px-1 font-mono text-[10px]">/</kbd>{" "}
              ou <kbd className="rounded border border-slate-600 bg-slate-900 px-1 font-mono text-[10px]">?</kbd>{" "}
              (lista completa).
            </span>
            <span className="shrink-0 text-blue-400">→</span>
          </Link>
          <Link
            href="/perfil#backup-local"
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-600 bg-slate-800/60 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-500/50 hover:text-white"
          >
            <span>
              <strong className="text-white">💾 Backup:</strong> salve seu progresso em um arquivo (JSON) no Perfil — útil ao trocar de aparelho.
            </span>
            <span className="shrink-0 text-blue-400">→</span>
          </Link>
        </div>

        {surpriseHref && (
          <Link
            href={surpriseHref}
            className="mb-8 mt-8 block rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-900/40 to-orange-900/40 p-6 transition hover:border-amber-400 hover:from-amber-800/50 hover:to-orange-800/50"
          >
            <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <h3 className="text-xl font-bold text-white">🎲 Surpreenda-me</h3>
                <p className="mt-1 text-sm text-amber-100/90">
                  Abrir uma aula aleatória do Ensino Fundamental — descubra algo novo hoje.
                </p>
              </div>
              <span className="shrink-0 text-2xl font-bold text-amber-300">→</span>
            </div>
          </Link>
        )}

        {/* Concursos CTA - Novo */}
        <Link href="/concursos" className="block mb-8 mt-8">
          <div className="bg-gradient-to-r from-yellow-600 via-purple-600 to-green-600 hover:from-yellow-700 hover:via-purple-700 hover:to-green-700 rounded-xl p-8 transition-all duration-300 shadow-2xl hover:shadow-3xl border border-yellow-500/50">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-7xl">🎓</div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-2">
                  Preparação para Concursos & Vestibulares
                </h3>
                <p className="text-white/90 mb-4">
                  Estude para ENEM, vestibulares e concursos públicos com videoaulas, questões e simulados
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">📺 Videoaulas</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">📝 Questões</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">⏱️ Simulados</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm text-white">📄 Materiais</span>
                </div>
              </div>
              <div className="text-white font-bold text-xl">→</div>
            </div>
          </div>
        </Link>

        {/* Chat CTA - Novo */}
        <Link href="/chat" className="block mb-8">
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 hover:from-purple-700 hover:via-blue-700 hover:to-pink-700 rounded-xl p-6 transition-all duration-300 shadow-xl hover:shadow-2xl border border-purple-500/50">
            <div className="flex items-center gap-6">
              <div className="text-6xl">💬</div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-1">
                  Chat da Comunidade
                </h3>
                <p className="text-white/90">
                  Conecte-se com outros estudantes, tire dúvidas e compartilhe materiais em tempo real!
                </p>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-white font-semibold">Online</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Personalized Greeting */}
        {profile?.name && (
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Olá, {profile.name}! 👋
            </h2>
            <p className="text-slate-300 mb-4">Continue estudando e alcance seus objetivos!</p>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="bg-slate-800/50 px-4 py-2 rounded-lg">
                <span className="text-slate-400 text-sm">Aulas concluídas: </span>
                <span className="text-white font-bold">{completedLessons.length}</span>
              </div>
              <div className="bg-slate-800/50 px-4 py-2 rounded-lg">
                <span className="text-slate-400 text-sm">Pontos: </span>
                <span className="text-yellow-400 font-bold">{profile.points || 0}</span>
              </div>
            </div>
          </div>
        )}

        {/* Continue Where You Left Off */}
        {lastLesson && (
          <Link href={lastLesson} className="block mb-8">
            <div className="bg-blue-600 hover:bg-blue-700 border border-blue-500 rounded-lg p-6 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="flex items-center gap-4">
                <div className="text-4xl">▶️</div>
                <div className="flex-1">
                  <p className="text-blue-100 text-sm mb-1">Continuar de onde parou</p>
                  <h3 className="text-xl font-bold text-white">
                    {lastLessonTitle} →
                  </h3>
                </div>
              </div>
            </div>
          </Link>
        )}
        
        <h2 className="text-3xl font-bold text-white mb-8 mt-8">Escolha uma Matéria</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {subjects.map((subject) => {
            const info = SUBJECT_INFO[subject];
            return (
              <Link
                key={subject}
                href={`/subjects/${subject}`}
                className="group block"
              >
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 transition-all duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 h-full">
                  <div className="text-5xl mb-3">{info.icon}</div>
                  <h2 className="text-xl font-bold text-white mb-2">
                    {info.name}
                  </h2>
                  <p className="text-slate-400 flex-grow">{info.description}</p>
                  <div className="mt-4 text-blue-400 group-hover:text-blue-300 transition-colors font-semibold">
                    Explorar →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Como Funciona?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-start">
              <div className="text-5xl mb-4 p-4 bg-slate-700 rounded-lg">📚</div>
              <h3 className="font-bold text-white mb-2 text-lg">1. Escolha uma matéria</h3>
              <p className="text-slate-400">
                Selecione a disciplina e série que deseja estudar
              </p>
            </div>
            <div className="flex flex-col items-start">
              <div className="text-5xl mb-4 p-4 bg-slate-700 rounded-lg">🎥</div>
              <h3 className="font-bold text-white mb-2 text-lg">2. Assista aulas</h3>
              <p className="text-slate-400">
                Aprenda com vídeos educacionais explicativos
              </p>
            </div>
            <div className="flex flex-col items-start">
              <div className="text-5xl mb-4 p-4 bg-slate-700 rounded-lg">⭐</div>
              <h3 className="font-bold text-white mb-2 text-lg">3. Faça quizzes</h3>
              <p className="text-slate-400">
                Teste seu conhecimento e ganhe pontos
              </p>
            </div>
            <div className="flex flex-col items-start">
              <div className="text-5xl mb-4 p-4 bg-slate-700 rounded-lg">🤖</div>
              <h3 className="font-bold text-white mb-2 text-lg">4. Use o Tutor de IA</h3>
              <p className="text-slate-400">
                Tire dúvidas instantaneamente com nossa IA especializada
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Recursos Adicionais</h2>
          <p className="text-slate-300 mb-6">Tem dúvidas? Nosso Tutor de IA está sempre disponível para ajudá-lo!</p>
          <Link
            href="/tutor"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg"
          >
            🤖 Tutor de IA - Faça perguntas →
          </Link>
        </div>
      </div>
    </>
  );
}
