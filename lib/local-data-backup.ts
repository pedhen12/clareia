/**
 * Backup/restauração de dados guardados no navegador (localStorage).
 * Não substitui conta na nuvem; serve para trocar de aparelho ou fazer cópia de segurança.
 */

export const LOCAL_BACKUP_VERSION = 1;

const EXACT_KEYS = new Set([
  "clareia_progress",
  "user_progress",
  "user_profile",
  "student_profile",
  "watch_history",
  "favorite_lessons",
  "last_lesson",
  "last_lesson_title",
  "study_days",
  "unlocked_achievements",
  "theme",
  "pomodoro_sessions",
  "user_respostas_concursos",
  "simulados_concursos",
  "chat_username",
  "clareia_recent_searches",
]);

function isBackupKey(key: string): boolean {
  return (
    EXACT_KEYS.has(key) ||
    key.startsWith("note_") ||
    key.startsWith("concurso_")
  );
}

export function collectClareiaLocalStorage(): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof window === "undefined") return out;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || !isBackupKey(key)) continue;
    const v = localStorage.getItem(key);
    if (v !== null) out[key] = v;
  }
  return out;
}

export function exportClareiaBackupJson(): string {
  return JSON.stringify(
    {
      version: LOCAL_BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      app: "clareia",
      entries: collectClareiaLocalStorage(),
    },
    null,
    2
  );
}

export function importClareiaBackupJson(
  raw: string
): { ok: true; keys: number } | { ok: false; error: string } {
  try {
    const data = JSON.parse(raw) as {
      version?: number;
      app?: string;
      entries?: Record<string, string>;
    };
    if (typeof data !== "object" || data === null) {
      return { ok: false, error: "Arquivo inválido." };
    }
    const entries = data.entries;
    if (!entries || typeof entries !== "object") {
      return { ok: false, error: "Backup sem dados (entries)." };
    }
    if (data.app && data.app !== "clareia") {
      return { ok: false, error: "Este arquivo não é do Clareia." };
    }
    let n = 0;
    for (const [k, v] of Object.entries(entries)) {
      if (typeof v !== "string" || !isBackupKey(k)) continue;
      localStorage.setItem(k, v);
      n++;
    }
    if (n === 0) {
      return { ok: false, error: "Nenhuma chave compatível para importar." };
    }
    return { ok: true, keys: n };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Erro ao ler JSON.";
    return { ok: false, error: msg };
  }
}
