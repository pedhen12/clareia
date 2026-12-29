"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CATEGORIAS_INFO, concursosData, type CategoriaConcurso } from "@/lib/concursos-data";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function MateriaPage() {
  const params = useParams();
  const categoria = params.categoria as CategoriaConcurso;
  const materia = decodeURIComponent(params.materia as string).replace(/-/g, " ");

  const info = CATEGORIAS_INFO[categoria];
  const videoaulas = concursosData.filter(
    (item) => item.categoria === categoria && item.materia.toLowerCase() === materia.toLowerCase() && item.tipo === "videoaula"
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Concursos", href: "/concursos" },
          { label: info?.nome ?? categoria, href: `/concursos/${categoria}` },
          { label: materia },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href={`/concursos/${categoria}`} className="text-slate-400 hover:text-white mb-6 inline-block">
          ← Voltar para {info?.nome ?? categoria}
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{materia}</h1>
          <p className="text-slate-400">{info?.nome}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-2">📹 Videoaulas</h3>
            <p className="text-3xl font-bold text-blue-400">{videoaulas.length}</p>
            <p className="text-sm text-slate-400 mt-1">disponíveis</p>
          </div>
          <Link href={`/concursos/${categoria}/${params.materia}/questoes`} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-green-500 transition-all">
            <h3 className="text-lg font-bold mb-2">📝 Questões</h3>
            <p className="text-sm text-slate-400">Em breve →</p>
          </Link>
          <Link href={`/concursos/${categoria}/${params.materia}/simulado`} className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition-all">
            <h3 className="text-lg font-bold mb-2">📊 Simulado</h3>
            <p className="text-sm text-slate-400">Em breve →</p>
          </Link>
        </div>

        <h2 className="text-2xl font-bold mb-4">Videoaulas</h2>
        {videoaulas.length === 0 ? (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 text-center text-slate-400">
            Nenhuma videoaula cadastrada ainda para esta matéria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videoaulas.map((video) => (
              <Link key={video.id} href={`/concursos/${categoria}/${params.materia}/${video.id}`} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-blue-500 transition-all group">
                <div className="flex gap-4 p-4">
                  <div className="flex-shrink-0">
                    <img
                      src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                      alt={video.titulo}
                      className="w-40 h-24 object-cover rounded bg-slate-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-300 transition-colors">{video.titulo}</h3>
                    <p className="text-slate-400 text-sm mb-2 line-clamp-2">{video.descricao}</p>
                    <span className="text-xs bg-blue-600 px-2 py-1 rounded">⏱ {video.duracao} min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
