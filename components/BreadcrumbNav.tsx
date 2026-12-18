import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function BreadcrumbNav({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;

  return (
    <div className="bg-slate-900 border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <nav aria-label="Trilha de navegação" className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
          {items.map((item, i) => (
            <span key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 && <span className="text-slate-600" aria-hidden>/</span>}
              {item.href ? (
                <Link href={item.href} className="hover:text-blue-400 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-white line-clamp-1">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
