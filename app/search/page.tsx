"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, Clock, X } from "lucide-react";
import { data } from "@/lib/data";
import type { Subject } from "@/lib/types";
import { SUBJECT_INFO, SUBJECT_ORDER } from "@/lib/subject-meta";
import { lessonPath } from "@/lib/paths";
import { getRecentSearches, pushRecentSearch, clearRecentSearches } from "@/lib/recent-searches";
import { LoadingSpinner } from "@/components/LoadingSpinner";

function SearchPageContent() {
  const searchParams = useSearchParams();
  const qFromUrl = searchParams.get("q") ?? "";
  const [searchQuery, setSearchQuery] = useState(qFromUrl);
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [gradeFilter, setGradeFilter] = useState<string>("all");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => { setRecent(getRecentSearches()); }, []);
  useEffect(() => { setSearchQuery(qFromUrl); }, [qFromUrl]);

  const allLessons = data.flatMap((subjectData) =>
    subjectData.lessons.map((lesson) => ({
      ...lesson,
      subject: subjectData.subject,
      subjectName: SUBJECT_INFO[subjectData.subject as Subject]?.name ?? subjectData.subject,
      grade: subjectData.grade,
    }))
  );

  const filteredLessons = useMemo(() => {
    return allLessons.filter((lesson) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.description.toLowerCase().includes(q) ||
        lesson.subjectName.toLowerCase().includes(q);
      const matchesSubject = subjectFilter === "all" || lesson.subject === subjectFilter;
      const matchesGrade = gradeFilter === "all" || lesson.grade === gradeFilter;
      return matchesSearch && matchesSubject && matchesGrade;
    });
  }, [allLessons, searchQuery, subjectFilter, gradeFilter]);

  const commitRecent = () => {
    const t = searchQuery.trim();
    if (t.length >= 2) {
      pushRecentSearch(t);
      setRecent(getRecentSearches());
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Busca</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Buscar aulas</h1>
          <p className="mt-2 text-slate-400">Encontre aulas por tema, matéria ou palavra-chave.</p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" aria-hidden="true" />
            <input
              type="search"
              placeholder="Ex.: frações, fotossíntese, verbos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={commitRecent}
              onKeyDown={(e) => { if (e.key === "Enter") commitRecent(); }}
              className="w-full bg-white/[0.03] border border-white/[0.1] rounded-2xl pl-12 pr-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60 transition-all"
            />
          </div>

          {recent.length > 0 && !searchQuery.trim() && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 mr-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Recentes:
              </span>
              {recent.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { setSearchQuery(r); pushRecentSearch(r); setRecent(getRecentSearches()); }}
                  className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs text-slate-300 hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  {r}
                </button>
              ))}
              <button
                type="button"
                onClick={() => { clearRecentSearches(); setRecent([]); }}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 ml-1"
              >
                <X className="h-3 w-3" aria-hidden="true" /> Limpar
              </button>
            </div>
          )}
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Matéria</label>
            <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="bg-white/[0.03] border border-white/[0.1] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="all">Todas as matérias</option>
              {SUBJECT_ORDER.map((s) => (
                <option key={s} value={s}>{SUBJECT_INFO[s].name}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-400">Série</label>
            <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} className="bg-white/[0.03] border border-white/[0.1] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option value="all">Todas as séries</option>
              <option value="6º ano">6º ano</option>
              <option value="7º ano">7º ano</option>
              <option value="8º ano">8º ano</option>
              <option value="9º ano">9º ano</option>
            </select>
          </div>
          {(subjectFilter !== "all" || gradeFilter !== "all" || searchQuery) && (
            <div className="flex items-end">
              <button type="button" onClick={() => { setSearchQuery(""); setSubjectFilter("all"); setGradeFilter("all"); }} className="text-sm text-slate-400 hover:text-white px-3 py-2.5">
                Limpar filtros
              </button>
            </div>
          )}
        </div>

        <p className="text-sm text-slate-400 mb-5">
          {filteredLessons.length} {filteredLessons.length === 1 ? "aula encontrada" : "aulas encontradas"}
          {searchQuery.trim() ? ` para “${searchQuery.trim()}”` : ""}
        </p>

        {filteredLessons.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-10 text-center">
            <p className="text-white font-semibold mb-2">Nenhuma aula encontrada</p>
            <p className="text-slate-400 text-sm">Tente outro termo ou remova os filtros.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLessons.map((lesson) => (
              <Link key={`${lesson.subject}-${lesson.grade}-${lesson.id}`} href={lessonPath(lesson.subject, lesson.grade, lesson.id)} className="group block">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all hover:bg-white/[0.04] hover:border-blue-500/30">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-[11px] bg-blue-500/15 text-blue-300 border border-blue-500/20 px-2 py-0.5 rounded-full">{lesson.subjectName}</span>
                        <span className="text-[11px] bg-white/[0.05] text-slate-300 border border-white/[0.08] px-2 py-0.5 rounded-full">{lesson.grade}</span>
                        <span className="text-[11px] text-slate-500">{lesson.duration} min</span>
                      </div>
                      <h2 className="text-base font-semibold text-white mb-1 group-hover:text-blue-100 transition-colors">{lesson.title}</h2>
                      <p className="text-slate-400 text-sm line-clamp-2">{lesson.description}</p>
                    </div>
                    <span className="text-blue-300 text-sm shrink-0 mt-1">Abrir →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center"><LoadingSpinner /></div>}>
      <SearchPageContent />
    </Suspense>
  );
}
