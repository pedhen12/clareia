/** Segmento de série na URL (ex.: "6º ano" → codificado). */
export function encodeGradeSegment(grade: string): string {
  return encodeURIComponent(grade);
}

export function subjectGradePath(subject: string, grade: string): string {
  return `/subjects/${subject}/${encodeGradeSegment(grade)}`;
}

export function lessonPath(
  subject: string,
  grade: string,
  lessonId: string,
  suffix: "" | "/quiz" = ""
): string {
  return `${subjectGradePath(subject, grade)}/${lessonId}${suffix}`;
}
