import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ClientShell } from "@/components/ClientShell";
import { SUBJECT_INFO, SUBJECT_ORDER } from "@/lib/subject-meta";
import { SubjectIcon } from "@/components/SubjectIcon";
import { getPublicSiteUrl } from "@/lib/site-url";

const siteUrl = getPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Clareia — Plataforma Educacional Gratuita",
  description: "Aprenda matemática, português, história, geografia, ciências e inglês com aulas em vídeo, quizzes e um tutor de IA. Gratuito para estudantes brasileiros do 6º ao 9º ano.",
  keywords: "educação, matemática, português, história, geografia, ciências, inglês, ensino fundamental, aulas online, quiz, tutor IA",
  openGraph: {
    title: "Clareia — Plataforma Educacional Gratuita",
    description: "Aprenda com aulas em vídeo, quizzes e tutor de IA. Gratuito para estudantes do 6º ao 9º ano.",
    url: siteUrl,
    siteName: "Clareia",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clareia — Plataforma Educacional",
    description: "Aprenda com aulas em vídeo, quizzes e tutor de IA. Gratuito!",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#3b82f6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✨</text></svg>" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Clareia" />
      </head>
      <body className="relative bg-slate-950 text-white antialiased">
        <a
          href="#main-content"
          className="absolute left-4 top-0 z-[100] -translate-y-full rounded-b-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Ir para o conteúdo
        </a>
        <Navbar />
        <ClientShell>
          <div className="flex min-h-screen flex-col">
            <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
              {children}
            </main>
            <footer className="mt-12 border-t border-slate-700 bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 py-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                {/* Brand */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">✨ Clareia</h3>
                  <p className="text-slate-400 text-sm">
                    Plataforma educacional interativa para estudantes brasileiros
                  </p>
                </div>

                {/* Navigation */}
                <div>
                  <h4 className="text-white font-bold mb-4">Navegação</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li>
                      <a href="/" className="hover:text-blue-400 transition-colors">
                        Home
                      </a>
                    </li>
                    <li>
                      <a href="/subjects" className="hover:text-blue-400 transition-colors">
                        Matérias
                      </a>
                    </li>
                    <li>
                      <a href="/concursos" className="hover:text-blue-400 transition-colors">
                        Concursos
                      </a>
                    </li>
                    <li>
                      <a href="/search" className="hover:text-blue-400 transition-colors">
                        Buscar
                      </a>
                    </li>
                    <li>
                      <a href="/tutor" className="hover:text-blue-400 transition-colors">
                        Tutor de IA
                      </a>
                    </li>
                    <li>
                      <a href="/ranking" className="hover:text-blue-400 transition-colors">
                        Ranking
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Subjects */}
                <div>
                  <h4 className="text-white font-bold mb-4">Matérias</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    {SUBJECT_ORDER.map((key) => {
                      const s = SUBJECT_INFO[key];
                      return (
                        <li key={key}>
                          <a
                            href={`/subjects/${key}`}
                            className="hover:text-blue-400 transition-colors"
                          >
                            <SubjectIcon subject={key} className="mr-2 inline h-4 w-4 align-[-2px]" />
                            {s.name}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="text-white font-bold mb-4">Sobre</h4>
                  <p className="text-slate-400 text-sm mb-4">
                    Clareia é uma plataforma educacional desenvolvida para tornar o aprendizado mais interativo e divertido.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li>
                      <a href="/termos" className="hover:text-blue-400 transition-colors">
                        Termos de Uso
                      </a>
                    </li>
                    <li>
                      <a href="/privacidade" className="hover:text-blue-400 transition-colors">
                        Política de Privacidade
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Copyright */}
              <div className="border-t border-slate-700 pt-8 text-center">
                <p className="text-slate-400 text-sm">
                  © 2026 Clareia. Feito com ❤️ para estudantes brasileiros.
                </p>
              </div>
            </div>
          </footer>
          </div>
        </ClientShell>
      </body>
    </html>
  );
}
