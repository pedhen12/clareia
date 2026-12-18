"use client";

import { useRef, useState } from "react";
import {
  exportClareiaBackupJson,
  importClareiaBackupJson,
} from "@/lib/local-data-backup";

export function LocalDataBackup() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const download = () => {
    const json = exportClareiaBackupJson();
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = URL.createObjectURL(blob);
    a.download = `clareia-backup-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg("Backup baixado. Guarde o arquivo em lugar seguro.");
    setTimeout(() => setMsg(null), 4000);
  };

  const onPickFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const raw = await file.text();
      const result = importClareiaBackupJson(raw);
      if (!result.ok) {
        setMsg(result.error);
        setTimeout(() => setMsg(null), 5000);
        return;
      }
      setMsg(`${result.keys} itens restaurados. Recarregando…`);
      setTimeout(() => window.location.reload(), 800);
    } catch {
      setMsg("Não foi possível ler o arquivo.");
      setTimeout(() => setMsg(null), 4000);
    }
  };

  return (
    <div
      id="backup-local"
      className="rounded-xl border border-slate-600 bg-slate-800/80 p-6"
    >
      <h3 className="mb-2 text-lg font-bold text-white">💾 Backup (neste aparelho)</h3>
      <p className="mb-4 text-sm text-slate-400">
        Exporte um arquivo JSON com progresso, favoritos, anotações e dados de concursos
        guardados no navegador. Útil para trocar de celular ou fazer uma cópia extra. Quem
        usa login no futuro poderá sincronizar na nuvem — por enquanto é só local.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={download}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Baixar backup
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="rounded-lg border border-slate-500 bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
        >
          Restaurar de arquivo…
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={onPickFile}
        />
      </div>
      {msg && (
        <p className="mt-3 text-sm text-amber-200" role="status">
          {msg}
        </p>
      )}
    </div>
  );
}
