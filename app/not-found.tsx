import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md text-center">
        <div className="mb-6 text-8xl">🔍</div>
        <h1 className="mb-2 text-6xl font-bold text-blue-400">404</h1>
        <h2 className="mb-4 text-2xl font-bold text-white">Página não encontrada</h2>
        <p className="mb-8 text-slate-400">
          A rota que você pediu não existe ou foi movida. Use os links abaixo para continuar
          estudando.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Link
            href="/"
            className="rounded-lg bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
          >
            🏠 Home
          </Link>
          <Link
            href="/subjects"
            className="rounded-lg bg-slate-700 px-6 py-3 font-bold text-white transition hover:bg-slate-600"
          >
            📚 Matérias
          </Link>
          <Link
            href="/concursos"
            className="rounded-lg bg-slate-700 px-6 py-3 font-bold text-white transition hover:bg-slate-600"
          >
            🎓 Concursos
          </Link>
          <Link
            href="/search"
            className="rounded-lg bg-slate-700 px-6 py-3 font-bold text-white transition hover:bg-slate-600"
          >
            🔍 Buscar
          </Link>
          <Link
            href="/tutor"
            className="rounded-lg bg-slate-700 px-6 py-3 font-bold text-white transition hover:bg-slate-600"
          >
            🤖 Tutor IA
          </Link>
        </div>
      </div>
    </div>
  );
}
