"use client";

import { useEffect, useState } from "react";
import { Trophy, Medal, Star, BookOpen } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";

interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  completed_lessons: number;
  grade: string;
}

export default function RankingPage() {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userRank, setUserRank] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const { data, error } = await supabase
          .from("leaderboard")
          .select("*")
          .order("points", { ascending: false })
          .limit(20);
        if (error) throw error;
        setLeaderboard(data || []);
        if (user) {
          const userIndex = data?.findIndex((entry) => entry.id === user.id);
          if (userIndex !== undefined && userIndex !== -1) setUserRank(userIndex + 1);
        }
      } catch (err) {
        console.error("Error loading leaderboard:", err);
      } finally {
        setLoading(false);
      }
    }
    loadLeaderboard();
  }, [user]);

  const rankBadge = (rank: number) => {
    if (rank === 1) return <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30"><Trophy className="h-5 w-5" /></span>;
    if (rank === 2) return <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-300/10 text-slate-200 border border-slate-400/20"><Medal className="h-5 w-5" /></span>;
    if (rank === 3) return <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10 text-orange-300 border border-orange-500/20"><Medal className="h-5 w-5" /></span>;
    return <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.04] text-slate-400 border border-white/[0.08] text-sm font-semibold">#{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Comunidade</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Ranking de estudantes</h1>
          <p className="mt-2 text-slate-400">Os alunos com mais pontos na plataforma.</p>
        </div>

        {loading ? (
          <div className="text-center text-slate-400 py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-blue-500 border-t-transparent mx-auto mb-4" />
            <p>Carregando ranking...</p>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-12 text-center">
            <div className="text-5xl mb-4">🏆</div>
            <p className="text-white font-semibold text-lg">Ainda não há estudantes no ranking.</p>
            <p className="text-slate-400 mt-2">Seja o primeiro a começar estudando.</p>
          </div>
        ) : (
          <>
            {leaderboard.length >= 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {leaderboard.slice(0, 3).map((student, index) => {
                  const rank = index + 1;
                  const isMe = student.id === user?.id;
                  const tone = rank === 1 ? "border-amber-500/30 bg-amber-500/[0.06]" : rank === 2 ? "border-slate-400/20 bg-white/[0.03]" : "border-orange-500/20 bg-orange-500/[0.04]";
                  return (
                    <div key={student.id} className={`rounded-2xl border p-6 ${tone} ${isMe ? "ring-2 ring-blue-500/60" : ""}`}>
                      <div className="flex items-center justify-between mb-4">
                        {rankBadge(rank)}
                        {isMe && <span className="text-[11px] font-medium px-2 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/20">Você</span>}
                      </div>
                      <h3 className="text-lg font-semibold text-white truncate">{student.name || "Estudante"}</h3>
                      <p className="text-sm text-slate-400 mb-5">{student.grade || "—"}</p>
                      <div className="flex gap-6">
                        <div>
                          <p className="text-xl font-semibold text-white inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-300" />{student.points}</p>
                          <p className="text-xs text-slate-500 mt-0.5">Pontos</p>
                        </div>
                        <div>
                          <p className="text-xl font-semibold text-white inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-emerald-300" />{student.completed_lessons}</p>
                          <p className="text-xs text-slate-500 mt-0.5">Aulas</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {leaderboard.length > 3 && (
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden">
                {leaderboard.slice(3).map((student, index) => {
                  const rank = index + 4;
                  const isMe = student.id === user?.id;
                  return (
                    <div key={student.id} className={`flex items-center justify-between gap-4 p-4 border-b border-white/[0.06] last:border-b-0 ${isMe ? "bg-blue-500/[0.06]" : "hover:bg-white/[0.02]"} transition-colors`}>
                      <div className="flex items-center gap-4 min-w-0">
                        {rankBadge(rank)}
                        <div className="min-w-0">
                          <p className="font-medium text-white truncate flex items-center gap-2">
                            {student.name || "Estudante"}
                            {isMe && <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/20">Você</span>}
                          </p>
                          <p className="text-xs text-slate-500">{student.grade || "—"}</p>
                        </div>
                      </div>
                      <div className="flex gap-6 text-right shrink-0">
                        <div><p className="font-semibold text-white">{student.points}</p><p className="text-[11px] text-slate-500">pontos</p></div>
                        <div><p className="font-semibold text-white">{student.completed_lessons}</p><p className="text-[11px] text-slate-500">aulas</p></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {userRank && userRank > 20 && (
              <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/[0.06] p-5 text-center">
                <p className="text-white"><span className="font-semibold">Sua posição:</span> #{userRank}</p>
                <p className="text-slate-400 text-sm mt-1">Continue estudando para subir no ranking.</p>
              </div>
            )}

            <div className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <h3 className="text-base font-semibold text-white mb-3">Como subir no ranking</h3>
              <ul className="text-slate-400 space-y-2 text-sm">
                <li>• Complete aulas e assista aos vídeos.</li>
                <li>• Faça quizzes e acumule pontos.</li>
                <li>• Estude com frequência para manter sua sequência.</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
