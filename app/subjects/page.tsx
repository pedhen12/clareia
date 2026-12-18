"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { data } from "@/lib/data";
import { SubjectIcon } from "@/components/SubjectIcon";
import { SUBJECT_INFO, SUBJECT_ORDER, SUBJECT_TINT } from "@/lib/subject-meta";

export default function SubjectsPage() {
  const subjects = SUBJECT_ORDER;

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="relative overflow-hidden border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_-20%,rgba(37,99,235,0.22),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Matérias
          </h1>
          <p className="mt-2 max-w-xl text-slate-400">
            Seis disciplinas do Ensino Fundamental, organizadas por série e por assunto.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => {
            const info = SUBJECT_INFO[subject];
            const tint = SUBJECT_TINT[subject];
            const lessonCount = data
              .filter((d) => d.subject === subject)
              .reduce((acc, d) => acc + d.lessons.length, 0);

            return (
              <Link
                key={subject}
                href={`/subjects/${subject}`}
                className="group flex flex-col rounded-2xl border border-white/[0.07] bg-slate-900/50 p-5 transition-all hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-slate-900"
              >
                <div className="flex items-start justify-between">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tint}`}>
                    <SubjectIcon subject={subject} className="h-5 w-5" />
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:text-slate-300"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-4 text-base font-semibold text-white">{info.name}</h2>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-400">
                  {info.description}
                </p>
                <p className="mt-4 text-xs text-slate-500">{lessonCount} aulas</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
