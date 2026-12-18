"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Bot,
  GraduationCap,
  MessageCircle,
  Play,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Target,
  Video,
} from "lucide-react";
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
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_-10%,rgba(37,99,235,0.28),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              Ensino Fundamental · 6º ao 9º ano · 100% gratuito
            </span>

            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Estudar ficou mais leve.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-400">
              Videoaulas curtas, quizzes que valem pontos e um tutor de IA para tirar
              dúvidas na hora. Tudo em um lugar só, do jeito que você aprende.
            </p>

            <form
              action="/search"
              className="mx-auto mt-8 flex w-full max-w-xl items-center gap-2 rounded-2xl border border-white/[0.08] bg-slate-900/60 p-2 shadow-xl shadow-slate-950/40 backdrop-blur transition-colors focus-within:border-blue-500/50"
            >
              <Search className="ml-2 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
              <input
                type="search"
                name="q"
                placeholder="O que você quer aprender hoje?"
                aria-label="Buscar aulas"
                className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                Buscar
              </button>
            </form>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm">
              <Link
                href="/subjects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-200"
              >
                Começar a estudar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tutor"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] px-5 py-3 font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/[0.04]"
              >
                <Bot className="h-4 w-4" aria-hidden="true" />
                Falar com o tutor
              </Link>
            </div>

            <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-y-6 border-t border-white/[0.06] pt-8 sm:grid-cols-4">
              {[
                [`${totalLessons}`, "aulas"],
                [`${subjects.length}`, "matérias"],
                ["4", "séries"],
                ["Grátis", "sempre"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-semibold tracking-tight text-white">{value}</dt>
                  <dd className="mt-0.5 text-xs uppercase tracking-wider text-slate-500">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {profile?.name && (
          <p className="mb-4 text-sm text-slate-400">
            Olá, <span className="font-medium text-white">{profile.name}</span> — você já
            concluiu {completedLessons.length}{" "}
            {completedLessons.length === 1 ? "aula" : "aulas"}.
          </p>
        )}

        {/* Progresso + continuar */}
        <div className="grid gap-3 md:grid-cols-2">
          <ProgressBar />
          {lastLesson && (
            <Link
              href={lastLesson}
              className="group flex items-center gap-4 rounded-xl border border-blue-500/25 bg-blue-500/[0.07] p-4 transition-colors hover:border-blue-400/50 hover:bg-blue-500/[0.12]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-blue-300/80">Continuar de onde parou</span>
                <span className="mt-0.5 block truncate text-sm font-semibold text-white">
                  {lastLessonTitle || "Última aula"}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-blue-300 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Matérias */}
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Matérias</h2>
              <p className="mt-1 text-sm text-slate-400">
                Escolha uma disciplina e comece pela sua série.
              </p>
            </div>
            <Link
              href="/subjects"
              className="hidden shrink-0 items-center gap-1 text-sm font-medium text-slate-400 transition-colors hover:text-white sm:flex"
            >
              Ver todas
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const info = SUBJECT_INFO[subject];
              const tint = SUBJECT_TINT[subject];
              const count = data
                .filter((block) => block.subject === subject)
                .reduce((sum, block) => sum + block.lessons.length, 0);

              return (
                <Link
                  key={subject}
                  href={`/subjects/${subject}`}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-slate-900/50 p-5 transition-all hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-slate-900"
                >
                  <div className="flex items-start justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tint}`}>
                      <SubjectIcon subject={subject} className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:text-slate-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{info.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{info.description}</p>
                  <p className="mt-4 text-xs text-slate-500">{count} aulas</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Concursos */}
        <section className="mt-14">
          <Link
            href="/concursos"
            className="group relative block overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-blue-600/20 via-indigo-600/10 to-slate-900/0 p-6 transition-colors hover:border-white/[0.18] sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Concursos e vestibulares
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  ENEM, vestibulares e concursos públicos com videoaulas, questões e
                  materiais de revisão.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Videoaulas", "Questões", "Simulados", "Materiais"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <ArrowRight className="hidden h-6 w-6 shrink-0 text-slate-500 transition-all group-hover:translate-x-1 group-hover:text-white sm:block" aria-hidden="true" />
            </div>
          </Link>
        </section>

        {/* Chat + surpreenda */}
        <section className="mt-4 grid gap-4 sm:grid-cols-2">
          <Link
            href="/chat"
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-slate-900/50 p-6 transition-colors hover:border-white/[0.16] hover:bg-slate-900"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Online
              </span>
            </div>
            <div className="mt-6">
              <h2 className="text-base font-semibold text-white">Chat da comunidade</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Tire dúvidas com outros estudantes e compartilhe materiais.
              </p>
            </div>
          </Link>

          {surpriseHref ? (
            <Link
              href={surpriseHref}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-slate-900/50 p-6 transition-colors hover:border-white/[0.16] hover:bg-slate-900"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-300">
                <Shuffle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-6">
                <h2 className="text-base font-semibold text-white">Surpreenda-me</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  Abra uma aula aleatória e descubra um assunto novo hoje.
                </p>
              </div>
            </Link>
          ) : (
            <div className="rounded-2xl border border-white/[0.07] bg-slate-900/50 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-300">
                <Shuffle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-base font-semibold text-white">Surpreenda-me</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Carregando uma sugestão…
              </p>
            </div>
          )}
        </section>

        {/* Como funciona */}
        <section className="mt-14 rounded-2xl border border-white/[0.07] bg-slate-900/40 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-400" aria-hidden="true" />
            <h2 className="text-xl font-semibold tracking-tight text-white">Como funciona</h2>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BookOpen, title: "Escolha a matéria", text: "Selecione a disciplina e a série que você está cursando." },
              { icon: Video, title: "Assista a aula", text: "Vídeos curtos, direto ao ponto, sem enrolação." },
              { icon: Star, title: "Faça o quiz", text: "Responda as questões e acumule pontos a cada acerto." },
              { icon: Bot, title: "Pergunte à IA", text: "Ficou com dúvida? O tutor responde na hora." },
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
