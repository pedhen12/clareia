"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, Flame, Pencil, Search, Share2, Star, CalendarDays, Clock, CheckCircle2 } from "lucide-react";
import { data } from "@/lib/data";
import { useProfile } from "@/hooks/useProfile";
import { useCompletedLessons } from "@/hooks/useCompletedLessons";
import type { Subject } from "@/lib/types";
import { SUBJECT_INFO, SUBJECT_ORDER } from "@/lib/subject-meta";
import { SubjectIcon } from "@/components/SubjectIcon";
import { lessonPath } from "@/lib/paths";
import { getPublicSiteUrl } from "@/lib/site-url";
import { LocalDataBackup } from "@/components/LocalDataBackup";

export default function PerfilPage() {
  const { profile, updateProfile } = useProfile();
  const { completedLessons, studyDays } = useCompletedLessons();
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState("");
  const [tempGrade, setTempGrade] = useState("");
  const [showCopied, setShowCopied] = useState(false);
  const [watchHistory, setWatchHistory] = useState<{ lessonId: string; subject: string; grade: string; title: string; timestamp: number }[]>([]);

  useEffect(() => {
    setTempName(profile?.name || "");
    setTempGrade(profile?.grade || "6º ano");
    const history = JSON.parse(localStorage.getItem("watch_history") || "[]");
    setWatchHistory(history.slice(0, 5));
  }, [profile]);

  const handleSaveProfile = async () => {
    await updateProfile({ name: tempName, grade: tempGrade });
    setIsEditing(false);
  };

  const handleShareProgress = async () => {
    const text = `Estou estudando no Clareia! Já completei ${completedLessons.length} aulas e tenho ${profile?.points || 0} pontos. ${getPublicSiteUrl()}`;
    try {
      await navigator.clipboard.writeText(text);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch {
      alert(text);
    }
  };

  const calculateStreak = () => {
    if (studyDays.length === 0) return 0;
    const sortedDays = [...studyDays].sort().reverse();
    let streak = 0;
    for (let i = 0; i < sortedDays.length; i++) {
      const expectedDate = new Date();
      expectedDate.setDate(expectedDate.getDate() - i);
      const expectedDateStr = expectedDate.toISOString().split("T")[0];
      if (sortedDays[i] === expectedDateStr) streak++;
      else break;
    }
    return streak;
  };

  const calendarDays = (() => {
    const days: { date: string; day: number; studied: boolean }[] = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      days.push({ date: dateStr, day: date.getDate(), studied: studyDays.includes(dateStr) });
    }
    return days;
  })();

  const subjectProgress = SUBJECT_ORDER.map((subject) => {
    const subjectLessons = data.filter((d) => d.subject === subject).flatMap((d) => d.lessons);
    const totalLessons = subjectLessons.length;
    const completedCount = subjectLessons.filter((lesson) => completedLessons.includes(lesson.id)).length;
    const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    return { subject, name: SUBJECT_INFO[subject].name, icon: SUBJECT_INFO[subject].icon, completed: completedCount, total: totalLessons, percentage };
  });

  const last7Days = (() => {
    const labels = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const days: { label: string; count: number }[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      days.push({ label: labels[date.getDay()], count: studyDays.includes(dateStr) ? 1 : 0 });
    }
    return days;
  })();
  const maxCount = Math.max(...last7Days.map((d) => d.count), 1);
  const streak = calculateStreak();

  const allLessons = data.flatMap((subjectData) =>
    subjectData.lessons.map((lesson) => ({
      ...lesson,
      subject: subjectData.subject,
      subjectName: SUBJECT_INFO[subjectData.subject as Subject]?.name || subjectData.subject,
      subjectIcon: SUBJECT_INFO[subjectData.subject as Subject]?.icon || "•",
      grade: subjectData.grade,
    }))
  );
  const completedLessonDetails = allLessons.filter((lesson) => completedLessons.includes(lesson.id));

  return (
    <div className="min-h-screen bg-slate-950">
      {isEditing && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/[0.1] rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-semibold text-white mb-1">Editar perfil</h2>
            <p className="text-sm text-slate-400 mb-5">Essas informações aparecem no seu perfil.</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-2">Nome</label>
                <input type="text" value={tempName} onChange={(e) => setTempName(e.target.value)} placeholder="Seu nome" className="w-full bg-slate-800 border border-white/[0.1] rounded-xl px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60" autoFocus />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Série</label>
                <select value={tempGrade} onChange={(e) => setTempGrade(e.target.value)} className="w-full bg-slate-800 border border-white/[0.1] rounded-xl px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/60">
                  <option value="6º ano">6º ano</option>
                  <option value="7º ano">7º ano</option>
                  <option value="8º ano">8º ano</option>
                  <option value="9º ano">9º ano</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleSaveProfile} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-xl transition-colors">Salvar</button>
                <button onClick={() => setIsEditing(false)} className="flex-1 bg-white/[0.05] hover:bg-white/[0.08] text-white font-semibold py-2.5 rounded-xl transition-colors border border-white/[0.08]">Cancelar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Sua conta</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Meu perfil</h1>
          <p className="mt-2 text-slate-400">Acompanhe seu progresso e personalize seus estudos.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-white">Informações</h2>
              <button onClick={() => setIsEditing(true)} className="inline-flex items-center gap-1.5 text-sm text-blue-300 hover:text-blue-200 transition-colors">
                <Pencil className="h-3.5 w-3.5" /> Editar
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Nome</p>
                <p className="mt-1 text-lg text-white font-medium">{profile?.name || "Estudante"}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Série</p>
                <p className="mt-1 text-lg text-white font-medium">{profile?.grade || "6º ano"}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <h2 className="text-base font-semibold text-white mb-5">Estatísticas</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-slate-400"><BookOpen className="h-4 w-4 text-emerald-300" />Aulas concluídas</span>
                <span className="text-2xl font-semibold text-white">{completedLessons.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-slate-400"><Star className="h-4 w-4 text-amber-300" />Pontos</span>
                <span className="text-2xl font-semibold text-amber-300">{profile?.points || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-slate-400"><Flame className="h-4 w-4 text-orange-300" />Sequência</span>
                <span className="text-2xl font-semibold text-orange-300">{streak} <span className="text-sm font-normal text-slate-400">dias</span></span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <h2 className="text-base font-semibold text-white mb-5">Ações rápidas</h2>
            <div className="space-y-3">
              <Link href="/subjects" className="flex items-center gap-2 w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors justify-center">
                <BookOpen className="h-4 w-4" /> Ver matérias
              </Link>
              <Link href="/search" className="flex items-center gap-2 w-full bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] text-white font-semibold py-2.5 px-4 rounded-xl transition-colors justify-center">
                <Search className="h-4 w-4" /> Buscar aulas
              </Link>
              <button onClick={handleShareProgress} className="flex items-center gap-2 w-full bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] text-white font-semibold py-2.5 px-4 rounded-xl transition-colors justify-center">
                <Share2 className="h-4 w-4" /> {showCopied ? "Copiado!" : "Compartilhar progresso"}
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <LocalDataBackup />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2"><CalendarDays className="h-4 w-4 text-blue-300" /> Progresso semanal</h2>
            <div className="flex items-end gap-2 h-32">
              {last7Days.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-blue-500 rounded-t transition-all" style={{ height: `${(day.count / maxCount) * 100}%`, minHeight: day.count > 0 ? "12px" : "4px", opacity: day.count > 0 ? 1 : 0.25 }} title={`${day.count} dia com estudo`} />
                  <span className="text-xs text-slate-500 font-medium">{day.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <h2 className="text-base font-semibold text-white mb-4">Progresso por matéria</h2>
            <div className="space-y-4">
              {subjectProgress.map((subj) => (
                <div key={subj.subject}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-200 flex items-center gap-2">
                      <SubjectIcon subject={subj.subject} className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {subj.name}
                    </span>
                    <span className="text-xs text-slate-500">{subj.completed}/{subj.total} ({subj.percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: `${subj.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 mb-8">
          <h2 className="text-base font-semibold text-white mb-4">Calendário de estudos (últimos 30 dias)</h2>
          <div className="grid grid-cols-10 gap-2">
            {calendarDays.map((day) => (
              <div key={day.date} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-colors ${day.studied ? "bg-emerald-500/80 text-white" : "bg-slate-800 text-slate-500"}`} title={day.date}>
                {day.day}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
            <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-emerald-500/80" /><span>Estudou</span></div>
            <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded bg-slate-800" /><span>Sem estudo</span></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {watchHistory.length > 0 && (
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2"><Clock className="h-4 w-4 text-blue-300" /> Histórico recente</h2>
              <div className="space-y-2">
                {watchHistory.map((item, idx) => (
                  <Link key={idx} href={lessonPath(item.subject, item.grade, item.lessonId)} className="block rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 hover:bg-white/[0.04] hover:border-blue-500/30 transition-colors">
                    <p className="font-medium text-white text-sm truncate">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-1 capitalize">{item.subject} • {item.grade}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
            <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Aulas concluídas recentemente</h2>
            {completedLessonDetails.length === 0 ? (
              <p className="text-slate-400 text-sm py-6">Você ainda não concluiu nenhuma aula. Comece por uma matéria!</p>
            ) : (
              <div className="space-y-2">
                {completedLessonDetails.slice(-5).reverse().map((lesson) => (
                  <Link key={lesson.id} href={lessonPath(lesson.subject, lesson.grade, lesson.id)} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 hover:bg-white/[0.04] hover:border-blue-500/30 transition-colors">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] text-slate-300 shrink-0">
                      <SubjectIcon subject={lesson.subject} className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm truncate">{lesson.title}</p>
                      <p className="text-xs text-slate-500">{lesson.subjectName} • {lesson.grade}</p>
                    </div>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
