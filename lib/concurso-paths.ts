/** Mesma regra de slug usada em `app/concursos/[categoria]/page.tsx`. */
export function concursoMateriaSlug(materia: string): string {
  return materia.toLowerCase().replace(/ /g, "-");
}

export function concursoVideoPath(
  categoria: string,
  materia: string,
  materialId: string
): string {
  return `/concursos/${categoria}/${concursoMateriaSlug(materia)}/${materialId}`;
}
