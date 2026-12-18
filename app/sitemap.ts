import type { MetadataRoute } from "next";
import { data } from "@/lib/data";
import { lessonPath } from "@/lib/paths";
import {
  CATEGORIAS_INFO,
  concursosData,
  type CategoriaConcurso,
} from "@/lib/concursos-data";
import { concursoMateriaSlug, concursoVideoPath } from "@/lib/concurso-paths";
import { getPublicSiteUrl } from "@/lib/site-url";

const base = getPublicSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths = [
    "/",
    "/subjects",
    "/concursos",
    "/search",
    "/tutor",
    "/chat",
    "/perfil",
    "/ranking",
    "/login",
    "/onboarding",
    "/conquistas",
    "/favoritas",
    "/anotacoes",
    "/upload-pdf",
    "/rifa",
    "/termos",
    "/privacidade",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));

  for (const block of data) {
    for (const lesson of block.lessons) {
      const lessonUrl = `${base}${lessonPath(block.subject, block.grade, lesson.id)}`;
      entries.push({
        url: lessonUrl,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.75,
      });
      entries.push({
        url: `${base}${lessonPath(block.subject, block.grade, lesson.id, "/quiz")}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.55,
      });
    }
  }

  const categorias = Object.keys(CATEGORIAS_INFO) as CategoriaConcurso[];
  for (const cat of categorias) {
    entries.push({
      url: `${base}/concursos/${cat}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.72,
    });
    for (const mat of CATEGORIAS_INFO[cat].materias) {
      entries.push({
        url: `${base}/concursos/${cat}/${concursoMateriaSlug(mat)}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.68,
      });
    }
  }

  const seenConcursoIds = new Set<string>();
  for (const item of concursosData) {
    if (item.tipo !== "videoaula" || !item.videoId) continue;
    if (seenConcursoIds.has(item.id)) continue;
    seenConcursoIds.add(item.id);
    entries.push({
      url: `${base}${concursoVideoPath(item.categoria, item.materia, item.id)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    });
  }

  return entries;
}
