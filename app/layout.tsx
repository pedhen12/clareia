import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ClientShell } from "@/components/ClientShell";
import { SUBJECT_INFO, SUBJECT_ORDER } from "@/lib/subject-meta";
import { SubjectIcon } from "@/components/SubjectIcon";
import { getPublicSiteUrl } from "@/lib/site-url";

const siteUrl = getPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Clareia - Plataforma Educacional Gratuita",
  description: "Aprenda matemática, português, história, geografia, ciências e inglês com aulas em vídeo, quizzes e um tutor de IA. Gratuito para estudantes brasileiros do 6º ao 9º ano.",
  keywords: "educação, matemática, português, história, geografia, ciências, inglês, ensino fundamental, aulas online, quiz, tutor IA",
  openGraph: {
    title: "Clareia - Plataforma Educacional Gratuita",
    description: "Aprenda com aulas em vídeo, quizzes e tutor de IA. Gratuito para estudantes do 6º ao 9º ano.",
    url: siteUrl,
    siteName: "Clareia",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clareia - Plataforma Educacional Gratuita",
    description: "Plataforma educacional gratuita com aulas, quizzes e tutor de IA",
  },
  robots: "index, follow",
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📚</text></svg>" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Clareia",
              description: "Plataforma educacional gratuita para estudantes do 6º ao 9º ano",
              url: siteUrl,
              sameAs: ["https://github.com/pedhen12/clareia"],
              areaServed: "BR",
              teaches: ["Matemática", "Português", "História", "Geografia", "Ciências", "Inglês"],
            }),
          }}
        />
      </head>
      <body className="bg-slate-950 text-slate-100">
        <ClientShell>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <footer className="bg-slate-900 border-t border-slate-800 mt-12">
              <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Clareia</h3>
                    <p className="text-slate-400 text-sm">
                      Educação gratuita e de qualidade para todos os estudantes brasileiros.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-4">Matérias</h4>
                    <ul className="space-y-2 text-sm">
                      {SUBJECT_ORDER.map((s) => (
                        <li key={s}>
                          <Link
                            href={`/subjects/${s}`}
                            className="text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2"
                          >
                            <SubjectIcon subject={s} className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                            {SUBJECT_INFO[s].name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-4">Recursos</h4>
                    <ul className="space-y-2 text-sm">
                      <li><Link href="/subjects" className="text-slate-400 hover:text-blue-400 transition-colors">Todas as aulas</Link></li>
                      <li><Link href="/concursos" className="text-slate-400 hover:text-blue-400 transition-colors">Concursos</Link></li>
                      <li><Link href="/tutor" className="text-slate-400 hover:text-blue-400 transition-colors">Tutor de IA</Link></li>
                      <li><Link href="/search" className="text-slate-400 hover:text-blue-400 transition-colors">Buscar aulas</Link></li>
                      <li><Link href="/perfil" className="text-slate-400 hover:text-blue-400 transition-colors">Meu perfil</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-white mb-4">Sobre</h4>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <a href="https://github.com/pedhen12/clareia" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                          GitHub
                        </a>
                      </li>
                      <li><Link href="/termos" className="text-slate-400 hover:text-blue-400 transition-colors">Termos de uso</Link></li>
                      <li><Link href="/privacidade" className="text-slate-400 hover:text-blue-400 transition-colors">Política de privacidade</Link></li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center">
                  <p className="text-slate-400 text-sm">© 2026 Clareia. Feito para estudantes brasileiros.</p>
                </div>
              </div>
            </footer>
          </div>
        </ClientShell>
      </body>
    </html>
  );
}
