"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CATEGORIAS_INFO, type CategoriaConcurso } from "@/lib/concursos-data";
import { useEffect, useState } from "react";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function CategoriaPage() {
  const params = useParams();
  const categoria = params.categoria as CategoriaConcurso;
  const info = CATEGORIAS_INFO[categoria];

  const [progressoPorMateria, setProgressoPorMateria] = useState<Record<string, number>>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const respostas = JSON.parse(localStorage.getItem("user_respostas_concursos") || "[]") as { categoria: string; materia: string }[];
      const progresso: Record<string, number> = {};
      info?.materias.forEach((materia) => {
        const respostasMateria = respostas.filter((r) => r.categoria === categoria && r.materia === materia);
        progresso[materia] = respostasMateria.length;
      });
      setProgressoPorMateria(progresso);
    }
  }, [categoria, info]);

  if (!info) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Categoria não encontrada</h1>
          <Link href="/concursos" className="text-blue-400 hover:underline">Voltar para Concursos</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Concursos", href: "/concursos" }, { label: info.nome }]} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link href="/concursos" className="text-slate-400 hover:text-white mb-6 inline-block">← Voltar para Concursos</Link>

        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">{info.icon}</span>
            <div>
              <h1 className="text-4xl font-bold">{info.nome}</h1>
              <p className="text-xl text-slate-300">{info.descricao}</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Matérias</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {info.materias.map((materia) => {
              const progresso = progressoPorMateria[materia] || 0;
              return (
                <Link key={materia} href={`/concursos/${categoria}/${materia.toLowerCase().replace(/ /g, "-")}`} className="group">
                  <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition-all hover:scale-105">
                    <h3 className="text-xl font-bold mb-3">{materia}</h3>
                    <div className="text-sm text-slate-400 mb-4">{progresso} questões resolvidas</div>
                    <div className="flex gap-2 text-xs">
                      <span className="bg-blue-600 px-2 py-1 rounded">Videoaulas</span>
                      <span className="bg-green-600 px-2 py-1 rounded">Questões</span>
                      <span className="bg-purple-600 px-2 py-1 rounded">Simulados</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-2">💡 Dica de Estudo</h3>
          <p className="text-slate-300">
            {categoria === "vestibular" && "Para vestibulares, foque em entender os conceitos profundamente. Resolva questões de provas anteriores da FUVEST, UNICAMP e UNESP."}
            {categoria === "enem" && "No ENEM, pratique interpretação de texto e questões interdisciplinares. Faça simulados cronometrados regularmente."}
            {categoria === "federal" && "Concursos federais exigem conhecimento amplo. Estude a lei seca e resolva muitas questões da banca organizadora."}
            {categoria === "estadual" && "Para concursos estaduais, conheça bem a legislação local e a estrutura do estado."}
            {categoria === "municipal" && "Concursos municipais são ótima porta de entrada. Estude português, matemática e conhecimentos gerais."}
            {categoria === "tribunais" && "Tribunais exigem muito direito. Foque em Constitucional e Administrativo, além de português e informática."}
            {categoria === "militar" && "Carreira militar requer disciplina. Estude matemática, física e português com rigor e faça muitos simulados."}
          </p>
        </div>
      </div>
    </div>
  );
}
