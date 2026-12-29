import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function BreadcrumbNav({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;

  return (
    <div className="border-b border-white/[0.06] bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <nav aria-label="Trilha de navegação" className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
          {items.map((item, i) => (
            <span key={`${item.label}-${i}`} className="flex items-center gap-1.5 min-w-0">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600 shrink-0" aria-hidden="true" />}
              {item.href ? (
                <Link href={item.href} className="hover:text-blue-300 transition-colors truncate">
                  {item.label}
                </Link>
              ) : (
                <span className="text-slate-200 truncate">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
