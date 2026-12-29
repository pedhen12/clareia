"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIAS_INFO, concursosData, type CategoriaConcurso } from "@/lib/concursos-data";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { saveLastConcursoVideo } from "@/lib/concurso-recent";

export default function VideoaulaPage() {
  const params = useParams();
  const pathname = usePathname();
  const categoria = params.categoria as CategoriaConcurso;
  const materia = decodeURIComponent(params.materia as string).replace(/-/g, " ");
  const videoId = params.id as string;

  const [concluido, setConcluido] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [shareHint, setShareHint] = useState<"idle" | "shared">("idle");
  const [playerErro, setPlayerErro] = useState(false);

  const video = concursosData.find(
    (item) => item.id === videoId && item.categoria === categoria && item.tipo === "videoaula"
  );
  const info = CATEGORIAS_INFO[categoria];

  useEffect(() => {
    if (typeof window !== "undefined") {
      const key = `concurso_${categoria}_${materia}_${videoId}`;
      const status = localStorage.getItem(key);
      setConcluido(status === "concluido");
    }
  }, [categoria, materia, videoId]);

  useEffect(() => {
    if (!video || typeof window === "undefined") return;
    saveLastConcursoVideo({
      href: pathname || window.location.pathname,
      title: video.titulo,
      savedAt: Date.now(),
    });
  }, [video, pathname, videoId]);

  const marcarConcluido = () => {
    if (typeof window !== "undefined") {
      const key = `concurso_${categoria}_${materia}_${videoId}`;
      const novoStatus = !concluido;
      if (novoStatus) localStorage.setItem(key, "concluido");
      else localStorage.removeItem(key);
      setConcluido(novoStatus);
    }
  };

  if (!video) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Vídeo não encontrado</h1>
          <Link href="/concursos" className="text-blue-400 hover:underline">Voltar para Concursos</Link>
        </div>
      </div>
    );
  }

  const materiaLabel = video.materia;
  const youtubeUrl = `https://www.youtube.com/watch?v=${video.videoId}`;

  const shareVideo = async () => {
    if (typeof window === "undefined") return;
    const nav = navigator;
    if (!nav.share) return;
    try {
      await nav.share({ title: `${video.titulo} - Clareia`, text: video.descricao ?? "", url: window.location.href });
      setShareHint("shared");
      setTimeout(() => setShareHint("idle"), 2000);
    } catch { /* cancelado */ }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Concursos", href: "/concursos" },
          { label: info?.nome ?? categoria, href: `/concursos/${categoria}` },
          { label: materiaLabel, href: `/concursos/${categoria}/${params.materia}` },
          { label: video.titulo },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link href={`/concursos/${categoria}/${params.materia}`} className="text-slate-400 hover:text-white mb-6 inline-block">
          ← Voltar para {materiaLabel}
        </Link>

        <div className="mb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-3xl shrink-0">{info?.icon}</span>
              <div className="min-w-0">
                <h1 className="text-3xl font-bold">{video.titulo}</h1>
                <p className="text-slate-400">{info?.nome} · {materiaLabel}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  if (typeof window === "undefined") return;
                  const url = `${window.location.origin}${pathname}`;
                  try {
                    await navigator.clipboard.writeText(url);
                    setLinkCopied(true);
                    setTimeout(() => setLinkCopied(false), 2000);
                  } catch { prompt("Copie o link:", url); }
                }}
                className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-200 transition hover:border-blue-500 hover:text-white"
              >
                {linkCopied ? "Copiado!" : "Copiar link"}
              </button>
              {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
                <button type="button" onClick={shareVideo} className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-200 transition hover:border-emerald-500 hover:text-white">
                  {shareHint === "shared" ? "Enviado!" : "Compartilhar"}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg overflow-hidden mb-6">
          <div className="relative bg-black" style={{ paddingBottom: "56.25%" }}>
            {playerErro || !video.videoId ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-900 px-6 text-center">
                <div className="text-5xl">📺</div>
                <p className="text-white font-bold text-lg">Vídeo indisponível no player</p>
                <p className="text-slate-400 text-sm max-w-md">O vídeo pode ter restrição de incorporação. Abra no YouTube para assistir normalmente.</p>
                <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                  Abrir no YouTube
                </a>
              </div>
            ) : (
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1&playsinline=1`}
                title={video.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>
          <div className="p-4 bg-slate-700 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-slate-300">Se o vídeo não carregar, abra no YouTube.</span>
            <div className="flex items-center gap-3">
              {!playerErro && video.videoId && (
                <button type="button" onClick={() => setPlayerErro(true)} className="text-xs text-slate-300 hover:text-white underline transition-colors">
                  Não carregou?
                </button>
              )}
              <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Abrir no YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 mb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold mb-2">Sobre esta aula</h2>
              <p className="text-slate-300">{video.descricao}</p>
            </div>
            <button
              onClick={marcarConcluido}
              className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap sm:ml-4 ${concluido ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}`}
            >
              {concluido ? "✓ Concluído" : "Marcar como concluído"}
            </button>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-slate-400 border-t border-slate-700 pt-4">
            <div><span className="font-semibold text-white">Duração:</span> {video.duracao} minutos</div>
            <div><span className="font-semibold text-white">Tipo:</span> Videoaula</div>
            <div><span className="font-semibold text-white">Categoria:</span> {info?.nome}</div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Outras aulas de {materiaLabel}</h3>
          <div className="space-y-3">
            {concursosData
              .filter((item) => item.categoria === categoria && item.materia === video.materia && item.tipo === "videoaula" && item.id !== videoId)
              .slice(0, 5)
              .map((outroVideo) => (
                <Link key={outroVideo.id} href={`/concursos/${categoria}/${params.materia}/${outroVideo.id}`} className="flex gap-3 p-3 rounded-lg hover:bg-slate-700 transition-colors">
                  <img src={`https://img.youtube.com/vi/${outroVideo.videoId}/mqdefault.jpg`} alt={outroVideo.titulo} className="w-32 h-20 object-cover rounded bg-slate-700" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold mb-1 truncate">{outroVideo.titulo}</h4>
                    <p className="text-sm text-slate-400 line-clamp-2">{outroVideo.descricao}</p>
                    <span className="text-xs text-slate-500 mt-1 inline-block">{outroVideo.duracao} min</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
