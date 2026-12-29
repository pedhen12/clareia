"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CATEGORIAS_INFO, type CategoriaConcurso } from "@/lib/concursos-data";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function QuestoesPage() {
  const params = useParams();
  const categoria = params.categoria as CategoriaConcurso;
  const materia = decodeURIComponent(params.materia as string).replace(/-/g, " ");
  const info = CATEGORIAS_INFO[categoria];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Concursos", href: "/concursos" },
          { label: info?.nome ?? categoria, href: `/concursos/${categoria}` },
          { label: materia, href: `/concursos/${categoria}/${params.materia}` },
          { label: "Questões" },
        ]}
      />
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h1 className="text-3xl font-bold mb-3">Questões — {materia}</h1>
        <p className="text-slate-400 mb-8">
          A prática de questões para esta matéria estará disponível em breve. Enquanto isso, aproveite as videoaulas para estudar o conteúdo.
        </p>
        <Link
          href={`/concursos/${categoria}/${params.materia}`}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Ver videoaulas
        </Link>
      </div>
    </div>
  );
}
