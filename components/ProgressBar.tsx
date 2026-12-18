"use client";

import { Flame, Star } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";

export function ProgressBar() {
  const { progress, isLoaded } = useProgress();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-slate-900/50 p-4">
        <div className="animate-pulse space-y-2">
          <div className="h-3 w-24 rounded bg-white/[0.06]" />
          <div className="h-4 w-40 rounded bg-white/[0.08]" />
        </div>
        <div className="h-10 w-10 rounded-lg bg-white/[0.06]" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-slate-900/50 p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-amber-300">
        <Star className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-wider text-slate-500">Seu progresso</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-white">
          <span>{progress.completedLessons.length} aulas concluídas</span>
          <span className="text-slate-600">·</span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            {progress.points} pontos
          </span>
        </p>
      </div>
    </div>
  );
}
