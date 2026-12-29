"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { achievements, getUnlockedAchievements } from "@/lib/achievements";
import { useProfile } from "@/hooks/useProfile";
import { useCompletedLessons } from "@/hooks/useCompletedLessons";

export default function ConquistasPage() {
  const { profile } = useProfile();
  const { completedLessons } = useCompletedLessons();
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);

  useEffect(() => {
    const unlocked = getUnlockedAchievements();
    setUnlockedAchievements(unlocked.map((a) => a.id));
  }, []);

  const calculateStreak = () => {
    if (typeof window === "undefined") return 0;
    const studyDays = JSON.parse(localStorage.getItem("study_days") || "[]") as string[];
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

  const stats = {
    completedLessons: completedLessons.length,
    streak: calculateStreak(),
    quizzesTaken: 0,
    points: profile?.points || 0,
  };

  const getProgress = (achievement: (typeof achievements)[0]) => {
    if (achievement.id.includes("lesson")) {
      const target = parseInt(achievement.id.split("-")[0], 10);
      return Math.min(100, (stats.completedLessons / target) * 100);
    }
    if (achievement.id.includes("streak")) {
      const target = parseInt(achievement.id.split("-")[1], 10);
      return Math.min(100, (stats.streak / target) * 100);
    }
    if (achievement.id.includes("points")) {
      const target = parseInt(achievement.id.split("-")[1], 10);
      return Math.min(100, (stats.points / target) * 100);
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-8 flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-300">
            <Trophy className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300/80">Progresso</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Conquistas</h1>
            <p className="mt-2 text-slate-400">{unlockedAchievements.length} de {achievements.length} desbloqueadas.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((achievement) => {
            const isUnlocked = unlockedAchievements.includes(achievement.id);
            const progress = getProgress(achievement);

            return (
              <div key={achievement.id} className={`rounded-2xl p-6 border transition-all ${isUnlocked ? "bg-yellow-500/[0.06] border-yellow-500/25" : "bg-white/[0.02] border-white/[0.07] opacity-75"}`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`text-4xl ${isUnlocked ? "" : "grayscale opacity-50"}`}>{achievement.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-1">{achievement.title}</h3>
                    <p className="text-sm text-slate-400">{achievement.description}</p>
                  </div>
                </div>

                {!isUnlocked && progress > 0 && (
                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                      <span>Progresso</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )}

                {isUnlocked && (
                  <div className="inline-flex items-center gap-2 text-emerald-300 text-sm font-medium">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Desbloqueada
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
