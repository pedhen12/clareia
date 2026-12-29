"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Bot, GraduationCap, MessageCircle, Play, Search, Shuffle, Sparkles, Star, Target, Video } from "lucide-react";
import { ProgressBar } from "@/components/ProgressBar";
import { SubjectIcon } from "@/components/SubjectIcon";
import { useProfile } from "@/hooks/useProfile";
import { useCompletedLessons } from "@/hooks/useCompletedLessons";
import { data } from "@/lib/data";
import { SUBJECT_INFO, SUBJECT_ORDER, SUBJECT_TINT } from "@/lib/subject-meta";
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
    const lastLessonPath = localStorage.getItem("last_lesson") || "";
    const lastTitle = localStorage.getItem("last_lesson_title") || "";
    setLastLesson(lastLessonPath);
    setLastLessonTitle(lastTitle);
    setSurpriseHref(pickRandomLessonPath());
  }, [router]);

  const subjects = SUBJECT_ORDER;
  const totalLessons = useMemo(() => data.reduce((acc, s) => acc + s.lessons.length, 0), []);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-slate-950 to-slate-950" />
          <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="absolute right-[-10%] top-[20%] h-[320px] w-[320px] rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Plataforma gratuita para o 6º ao 9º ano
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Estudar fica mais claro
              <span className="block text-blue-300">quando o caminho é simples.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              Aulas em vídeo, quizzes e um tutor de IA para tirar dúvidas — organizado por matéria e série, no seu ritmo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/subjects" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500">
                Começar a estudar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/concursos" className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/[0.06]">
                Concursos e ENEM
              </Link>
              <Link href="/chat" className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat da comunidade
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-slate-500" aria-hidden="true" />6 matérias</span>
              <span className="inline-flex items-center gap-2"><Video className="h-4 w-4 text-slate-500" aria-hidden="true" />{totalLessons} aulas</span>
              <span className="inline-flex items-center gap-2"><Bot className="h-4 w-4 text-slate-500" aria-hidden="true" />Tutor de IA</span>
              <span className="inline-flex items-center gap-2"><Target className="h-4 w-4 text-slate-500" aria-hidden="true" />Quizzes por aula</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 border border-blue-500/20"><Play className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm font-semibold text-white">Aulas objetivas</p>
                  <p className="text-xs text-slate-400">Vídeo + resumo + prática</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Cada aula vai direto ao ponto, com quiz para fixar o conteúdo.</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"><Target className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm font-semibold text-white">Progresso que faz sentido</p>
                  <p className="text-xs text-slate-400">Acompanhe o que já aprendeu</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Marque aulas concluídas, ganhe pontos e veja sua evolução por matéria.</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 border border-violet-500/20"><Bot className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm font-semibold text-white">Ajuda quando travar</p>
                  <p className="text-xs text-slate-400">Tutor de IA no seu ritmo</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">Pergunte o que não entendeu e receba uma explicação passo a passo.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-14">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">Painel</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-white">
                {profile?.name ? `Bem-vindo de volta, ${profile.name.split(" ")[0]}` : "Seu espaço de estudo"}
              </h2>
            </div>
          </div>
          <ProgressBar />
        </div>

        <div className="mb-14 grid gap-3 sm:grid-cols-2">
          {lastLesson && (
            <Link href={lastLesson} className="group flex items-center justify-between gap-4 rounded-xl border border-blue-500/25 bg-blue-500/[0.07] px-5 py-4 transition-colors hover:bg-blue-500/[0.12]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-blue-400">Continuar de onde parou</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">{lastLessonTitle || "Última aula"}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors group-hover:bg-blue-500">
                <Play className="h-4 w-4 translate-x-px" aria-hidden="true" />
              </span>
            </Link>
          )}
          {surpriseHref && (
            <Link href={surpriseHref} className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 transition-colors hover:bg-white/[0.04]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">Não sabe por onde começar?</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">Me surpreenda com uma aula</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-slate-300 transition-colors group-hover:text-white">
                <Shuffle className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>

        <section className="mb-20">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">Ensino fundamental</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Matérias</h2>
              <p className="mt-2 text-sm text-slate-400">Conteúdo do 6º ao 9º ano, uma aula de cada vez.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/subjects" className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white">
                Ver todas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/search" className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white">
                <Search className="h-4 w-4" aria-hidden="true" />
                Buscar
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const info = SUBJECT_INFO[subject];
              const subjectData = data.find((d) => d.subject === subject);
              const lessonCount = subjectData?.lessons.length || 0;
              const completedCount = subjectData?.lessons.filter((l) => completedLessons.includes(l.id)).length || 0;
              const tint = SUBJECT_TINT[subject];
              return (
                <Link key={subject} href={`/subjects/${subject}`} className="group relative flex flex-col rounded-xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-white/[0.04]">
                  <div className="flex items-start justify-between gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] ${tint}`}>
                      <SubjectIcon subject={subject} className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:text-slate-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{info.name}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-400">{info.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-slate-500">
                    <span>{lessonCount} aulas</span>
                    {completedCount > 0 && <span className="font-medium text-emerald-400/90">{completedCount} concluída{completedCount !== 1 ? "s" : ""}</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mb-20">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400/90">Prepare-se</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Concursos e vestibulares</h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">Videoaulas organizadas por categoria e matéria. Questões e simulados em evolução.</p>
            </div>
            <Link href="/concursos" className="inline-flex items-center gap-2 self-start rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-100 transition-colors hover:bg-amber-500/15">
              Explorar trilhas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Link href="/concursos" className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-amber-500/[0.07] to-transparent p-6 transition-colors hover:border-amber-500/20">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">Estude por objetivo</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">ENEM, vestibulares e carreiras públicas. Escolha a trilha e siga pelas matérias.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-amber-200/90">
                Ver categorias
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>

            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Trilhas disponíveis</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-300">
                {["ENEM", "Vestibulares", "Federais", "Estaduais", "Municipais", "Tribunais & Militar"].map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-slate-500" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-slate-500">Videoaulas já disponíveis. Banco de questões e simulados será expandido.</p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] pt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Como funciona</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white">Simples por dentro.</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {[
              { icon: BookOpen, title: "Escolha a matéria", text: "Navegue por disciplina e série. Tudo organizado por assunto." },
              { icon: Play, title: "Assista e pratique", text: "Vídeo curto, quiz na sequência. Você marca o que concluiu." },
              { icon: Bot, title: "Tire dúvidas", text: "O tutor de IA explica o que travou, no contexto da aula." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
