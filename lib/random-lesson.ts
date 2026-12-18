import { data } from "./data";
import { lessonPath } from "./paths";

/** Caminho aleatório para uma aula do Ensino Fundamental (para "Surpreenda-me"). */
export function pickRandomLessonPath(): string {
  const entries = data.flatMap((block) =>
    block.lessons.map((lesson) => ({
      subject: block.subject,
      grade: block.grade,
      id: lesson.id,
    }))
  );
  if (entries.length === 0) return "/subjects";
  const pick = entries[Math.floor(Math.random() * entries.length)];
  return lessonPath(pick.subject, pick.grade, pick.id);
}
