"use client";

import Link from "next/link";
import { CATEGORIAS_INFO, type CategoriaConcurso } from "@/lib/concursos-data";
import { useEffect, useState } from "react";
import { getLastConcursoVideo, type LastConcursoVideo } from "@/lib/concurso-recent";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function ConcursosPage() {
  const [questoesResolvidas, setQuestoesResolvidas] = useState(0);
  const [simuladosFeitos, setSimuladosFeitos] = useState(0);
  const [tempoEstudo, setTempoEstudo] = useState(0);
  const [ultimoVideo, setUltimoVideo] = useState<LastConcursoVideo | null>(null);

  useEffect(() => { setUltimoVideo(getLastConcursoVideo()); }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const respostas = JSON.parse(localStorage.getItem("user_respostas_concursos") || "[]");
      const simulados = JSON.parse(localStorage.getItem("simulados_concursos") || "[]") as { concluido: boolean }[];
      setQuestoesResolvidas(respostas.length);
      setSimuladosFeitos(simulados.filter((s) => s.concluido).length);
      const minutos = respostas.length * 2;
      setTempoEstudo(Math.floor(minutos / 60));
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Concursos" }]} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Concursos e Vestibulares
          </h1>
          <p className="text-xl text-slate-300 mb-6">
            Prepare-se para vestibulares, ENEM e concursos públicos com videoaulas organizadas por matéria.
          </p>
          {ultimoVideo && (
            <Link
              href={ultimoVideo.href}
              className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-blue-600/50 bg-slate-800/90 px-4 py-3 transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-400">Continuar de onde parou</p>
                <p className="mt-1 truncate font-medium text-white">{ultimoVideo.title}</p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-blue-300">Abrir →</span>
            </Link>
          )}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">{questoesResolvidas}</div>
              <div className="text-sm text-slate-400">Questões Resolvidas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">{simuladosFeitos}</div>
              <div className="text-sm text-slate-400">Simulados Completos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">{tempoEstudo}h</div>
              <div className="text-sm text-slate-400">Tempo de Estudo</div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Escolha sua categoria</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(Object.keys(CATEGORIAS_INFO) as CategoriaConcurso[]).map((key) => {
              const cat = CATEGORIAS_INFO[key];
              return (
                <Link key={key} href={`/concursos/${key}`} className="group">
                  <div className={`bg-gradient-to-br ${cat.cor} rounded-xl p-6 transition-all hover:scale-105 hover:shadow-2xl h-full`}>
                    <div className="text-5xl mb-4">{cat.icon}</div>
                    <h3 className="text-2xl font-bold mb-2">{cat.nome}</h3>
                    <p className="text-white/80 mb-4">{cat.descricao}</p>
                    <div className="flex items-center text-sm font-semibold">
                      <span>Acessar</span>
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
          <h3 className="text-xl font-bold mb-4">Como funciona?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl mb-3">🎥</div>
              <h4 className="font-bold mb-2">Videoaulas</h4>
              <p className="text-slate-400 text-sm">Assista aulas focadas nos temas que mais caem nas provas</p>
            </div>
            <div>
              <div className="text-3xl mb-3">📝</div>
              <h4 className="font-bold mb-2">Questões <span className="text-xs text-amber-300 font-normal">(em breve)</span></h4>
              <p className="text-slate-400 text-sm">Prática com questões de provas anteriores — em expansão.</p>
            </div>
            <div>
              <div className="text-3xl mb-3">📊</div>
              <h4 className="font-bold mb-2">Simulados <span className="text-xs text-amber-300 font-normal">(em breve)</span></h4>
              <p className="text-slate-400 text-sm">Simulados completos para treinar tempo e estratégia.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
