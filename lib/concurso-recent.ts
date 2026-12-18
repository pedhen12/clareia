const STORAGE_KEY = "clareia_last_concurso_video";

export type LastConcursoVideo = {
  href: string;
  title: string;
  savedAt: number;
};

export function saveLastConcursoVideo(entry: LastConcursoVideo): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
  } catch {
    /* quota / privado */
  }
}

export function getLastConcursoVideo(): LastConcursoVideo | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as LastConcursoVideo;
    if (typeof p?.href !== "string" || typeof p?.title !== "string") return null;
    return p;
  } catch {
    return null;
  }
}
