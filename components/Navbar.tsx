'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Bot,
  ChevronRight,
  GraduationCap,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { UserMenu } from '@/components/AuthButton';

const LINKS = [
  { href: '/subjects', label: 'Matérias', icon: BookOpen },
  { href: '/concursos', label: 'Concursos', icon: GraduationCap },
  { href: '/tutor', label: 'Tutor IA', icon: Bot },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
  { href: '/perfil', label: 'Perfil', icon: User },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { user, isAuthenticated, loading } = useAuth();

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') || 'dark';
      setTheme(savedTheme);
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(savedTheme);
    }
  }, []);

  // Fecha o menu mobile ao trocar de rota
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    if (typeof window === 'undefined') return;
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const linkClass = (href: string) =>
    [
      'rounded-full px-3.5 py-2 text-sm transition-colors',
      isActive(href)
        ? 'bg-white/[0.07] text-white'
        : 'text-slate-400 hover:bg-white/[0.04] hover:text-white',
    ].join(' ');

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-900/30">
            <Sparkles className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-white transition-colors group-hover:text-blue-200">
            Clareia
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={linkClass(href)}>
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/search"
            className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] py-2 pl-3 pr-2.5 text-sm text-slate-400 transition-colors hover:border-white/20 hover:text-white"
            aria-label="Buscar aulas"
          >
            <Search className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span className="hidden lg:inline">Buscar</span>
            <kbd className="hidden rounded border border-white/10 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] leading-4 text-slate-500 lg:inline">
              ⌘K
            </kbd>
          </Link>

          {mounted && (
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          )}

          {!loading &&
            (isAuthenticated && user ? (
              <UserMenu
                user={{
                  email: user.email,
                  name: user.user_metadata?.name || user.email?.split('@')[0],
                  avatar_url: user.user_metadata?.avatar_url,
                }}
              />
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                Entrar
              </Link>
            ))}
        </div>

        {/* Mobile trigger */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile sheet */}
      {isOpen && (
        <div className="border-t border-white/[0.06] bg-slate-950 px-3 pb-4 pt-2 md:hidden">
          <div className="flex flex-col">
            {LINKS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm transition-colors ${
                  isActive(href)
                    ? 'bg-white/[0.07] text-white'
                    : 'text-slate-300 hover:bg-white/[0.04]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[18px] w-[18px] text-slate-500" strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-600" aria-hidden="true" />
              </Link>
            ))}
            <Link
              href="/search"
              className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-slate-300 transition-colors hover:bg-white/[0.04]"
            >
              <span className="flex items-center gap-3">
                <Search className="h-[18px] w-[18px] text-slate-500" strokeWidth={1.75} aria-hidden="true" />
                Buscar
              </span>
              <ChevronRight className="h-4 w-4 text-slate-600" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3 flex items-center gap-2">
            {mounted && (
              <button
                onClick={toggleTheme}
                className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.08] text-sm text-slate-300"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
                {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
              </button>
            )}
            {!loading && !isAuthenticated && (
              <Link
                href="/login"
                className="flex h-10 flex-1 items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white"
              >
                Entrar
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
