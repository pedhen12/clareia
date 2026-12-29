"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, ChevronRight, Clock, PlayCircle } from "lucide-react";
import { data } from "@/lib/data";
import type { Subject } from "@/lib/types";
import { SUBJECT_INFO, SUBJECT_TINT } from "@/lib/subject-meta";
import { SubjectIcon } from "@/components/SubjectIcon";
import { lessonPath } from "@/lib/paths";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function GradeLessonsPage() {
  const params = useParams();
  const subject = params.subject as string;
  const grade = decodeURIComponent(params.grade as string);
  const info = SUBJECT_INFO[subject as Subject];
  const tint = SUBJECT_TINT[subject as Subject] ?? "text-slate-300";

  const subjectData = data.find((d) => d.subject === subject && d.grade === grade);
  const lessons = subjectData?.lessons || [];

  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    const progress = JSON.parse(localStorage.getItem("user_progress") || "{}");
    setCompletedLessons(progress.completedLessons || []);
  }, []);

  const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
  const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-950">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Matérias", href: "/subjects" },
          { label: info?.name ?? subject, href: `/subjects/${subject}` },
          { label: grade },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between mb-8">
          <div className="flex items-start gap-4">
            <span className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] ${tint}`}>
              <SubjectIcon subject={subject as Subject} className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{info?.name ?? subject}</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">{grade}</h1>
              <p className="mt-2 text-slate-400">{lessons.length} aulas disponíveis</p>
            </div>
          </div>
          {lessons.length > 0 && (
            <div className="w-full sm:w-64 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Progresso</span>
                <span className="font-semibold text-white">{doneCount}/{lessons.length}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">{pct}% concluído</p>
            </div>
          )}
        </div>

        {lessons.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-10 text-center">
            <p className="text-white font-semibold">Nenhuma aula cadastrada para esta série ainda.</p>
            <p className="text-slate-400 mt-2 text-sm">Escolha outra série para continuar estudando.</p>
            <Link href={`/subjects/${subject}`} className="inline-flex mt-5 text-blue-400 hover:text-blue-300 font-medium">← Voltar para {info?.name ?? "matéria"}</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {lessons.map((lesson, index) => {
              const isDone = completedLessons.includes(lesson.id);
              return (
                <Link key={lesson.id} href={lessonPath(subject, grade, lesson.id)} className="group block">
                  <div className={`flex items-start gap-4 rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${isDone ? "border-emerald-500/25 bg-emerald-500/[0.04] hover:bg-emerald-500/[0.07]" : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/35"}`}>
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-semibold ${isDone ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-white/[0.08] bg-white/[0.03] text-slate-300"}`}>
                      {isDone ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> : index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-white group-hover:text-blue-100 transition-colors">{lesson.title}</h2>
                        {isDone && <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">Concluída</span>}
                      </div>
                      <p className="text-sm text-slate-400 mt-1 line-clamp-2">{lesson.description}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{lesson.duration} min</span>
                        <span className="inline-flex items-center gap-1.5 text-blue-300"><PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />Assistir aula</span>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-blue-300 transition-colors shrink-0 mt-1" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
