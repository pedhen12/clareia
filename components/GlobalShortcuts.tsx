"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

function isTypingContext(target: HTMLElement | null) {
  if (!target) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
}

/**
 * Atalhos globais: ⌘K / Ctrl+K → busca; / → busca; ? → ajuda; Esc fecha a ajuda.
 */
export function GlobalShortcuts() {
  const router = useRouter();
  const pathname = usePathname();
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;

      if (helpOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          setHelpOpen(false);
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      if (isTypingContext(target)) return;

      const isQuestionMark = e.key === "?" || (e.shiftKey && e.key === "/");
      if (isQuestionMark) {
        e.preventDefault();
        setHelpOpen(true);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (pathname !== "/search") {
          router.push("/search");
        }
        return;
      }

      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (pathname !== "/search") {
          router.push("/search");
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, pathname, helpOpen]);

  if (!helpOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-help-title"
      onClick={() => setHelpOpen(false)}
    >
      <div
        className="max-w-md rounded-xl border border-slate-600 bg-slate-900 p-6 text-slate-200 shadow-2xl"
        onClick={(ev) => ev.stopPropagation()}
      >
        <h2 id="shortcuts-help-title" className="text-lg font-bold text-white">
          Atalhos do teclado
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Fora de campos de texto. Pressione <kbd className="rounded border border-slate-600 bg-slate-800 px-1 font-mono text-xs">Esc</kbd> para fechar.
        </p>
        <ul className="mt-4 space-y-3 text-sm">
          <li className="flex justify-between gap-4">
            <span>Abrir busca</span>
            <span className="shrink-0 font-mono text-xs text-slate-400">
              <kbd className="rounded border border-slate-600 bg-slate-800 px-1">⌘</kbd>{" "}
              <kbd className="rounded border border-slate-600 bg-slate-800 px-1">K</kbd>{" "}
              ou <kbd className="rounded border border-slate-600 bg-slate-800 px-1">Ctrl</kbd>{" "}
              <kbd className="rounded border border-slate-600 bg-slate-800 px-1">K</kbd>
            </span>
          </li>
          <li className="flex justify-between gap-4">
            <span>Abrir busca</span>
            <kbd className="rounded border border-slate-600 bg-slate-800 px-2 font-mono text-xs">/</kbd>
          </li>
          <li className="flex justify-between gap-4">
            <span>Esta ajuda</span>
            <kbd className="rounded border border-slate-600 bg-slate-800 px-2 font-mono text-xs">?</kbd>
          </li>
        </ul>
        <button
          type="button"
          onClick={() => setHelpOpen(false)}
          className="mt-6 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
