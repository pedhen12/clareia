"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { BookOpen, ChevronRight, Clock } from "lucide-react";
import { data } from "@/lib/data";
import type { Subject } from "@/lib/types";
import { SUBJECT_INFO, SUBJECT_TINT } from "@/lib/subject-meta";
import { SubjectIcon } from "@/components/SubjectIcon";
import { subjectGradePath } from "@/lib/paths";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

const grades = ["6º ano", "7º ano", "8º ano", "9º ano"] as const;

export default function SubjectPage() {
  const params = useParams();
  const subject = params.subject as string;
  const info = SUBJECT_INFO[subject as Subject];
  const tint = SUBJECT_TINT[subject as Subject] ?? "text-slate-300";

  if (!info) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        <p className="text-slate-400">Matéria não encontrada.</p>
        <Link href="/subjects" className="text-blue-400 hover:underline mt-4 inline-block">Voltar para matérias</Link>
      </div>
    );
  }

  const availableGrades = data.filter((d) => d.subject === subject).map((d) => d.grade);

  return (
    <div className="min-h-screen bg-slate-950">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Matérias", href: "/subjects" },
          { label: info.name },
        ]}
      />

      <div className="relative overflow-hidden border-b border-white/[0.06]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_-10%,rgba(59,130,246,0.18),transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-start gap-4">
            <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] ${tint}`}>
              <SubjectIcon subject={subject as Subject} className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Matéria</p>
              <h1 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight text-white">{info.name}</h1>
              <p className="mt-2 text-slate-400 max-w-2xl">{info.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold text-white">Escolha sua série</h2>
            <p className="text-sm text-slate-400 mt-1">Conteúdo organizado do 6º ao 9º ano.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {grades.map((grade) => {
            const hasContent = availableGrades.includes(grade);
            const lessonCount = data.find((d) => d.subject === subject && d.grade === grade)?.lessons.length || 0;
            const card = (
              <div className={`group relative rounded-2xl border p-6 transition-all ${hasContent ? "border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/40 hover:-translate-y-0.5" : "border-white/[0.05] bg-white/[0.01] opacity-60"}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-xs font-semibold ${hasContent ? "bg-blue-500/15 text-blue-300 border border-blue-500/20" : "bg-slate-800 text-slate-400 border border-slate-700"}`}>
                    {grade}
                  </span>
                  {hasContent && <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-blue-300 transition-colors" aria-hidden="true" />}
                </div>
                <p className={`mt-4 text-lg font-semibold ${hasContent ? "text-white" : "text-slate-400"}`}>
                  {hasContent ? "Ver aulas" : "Em breve"}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" aria-hidden="true" />{lessonCount} aulas</span>
                  {hasContent && <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />~{Math.max(1, Math.round(lessonCount * 12))} min</span>}
                </div>
              </div>
            );
            return hasContent ? (
              <Link key={grade} href={subjectGradePath(subject, grade)} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl">
                {card}
              </Link>
            ) : (
              <div key={grade}>{card}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
