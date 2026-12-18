'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserMenu } from '@/components/AuthButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { user, isAuthenticated, loading } = useAuth();

  // Load theme on mount
  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') || 'dark';
      setTheme(savedTheme);
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    if (typeof window === 'undefined') return;
    
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const getLinkClasses = (href: string) => {
    const baseClasses = "text-slate-300 hover:text-white transition-colors font-medium";
    const activeClasses = "text-blue-400 border-b-2 border-blue-400";
    return isActive(href) ? `${baseClasses} ${activeClasses}` : baseClasses;
  };

  return (
    <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white hover:text-blue-400 transition-colors">
          ✨ Clareia
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className={getLinkClasses("/")}>
            Home
          </Link>
          <Link href="/subjects" className={getLinkClasses("/subjects")}>
            Matérias
          </Link>
          <Link href="/concursos" className={getLinkClasses("/concursos")}>
            🎓 Concursos
          </Link>
          <Link href="/search" className={`${getLinkClasses("/search")} inline-flex items-center gap-2`}>
            <span>🔍 Buscar</span>
            <kbd className="hidden rounded border border-slate-600 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-normal text-slate-400 lg:inline">
              ⌘K
            </kbd>
          </Link>
          <Link href="/tutor" className={getLinkClasses("/tutor")}>
            🤖 IA
          </Link>
          <Link href="/chat" className={getLinkClasses("/chat")}>
            💬 Chat
          </Link>
          <Link href="/perfil" className={getLinkClasses("/perfil")}>
            👤 Perfil
          </Link>
          
          {/* Theme Toggle */}
          {mounted && (
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-400 hover:text-white transition-colors text-xl"
              title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          )}
          
          {/* Auth-based menu */}
          {!loading && (
            <>
              {isAuthenticated && user ? (
                <UserMenu user={{
                  email: user.email,
                  name: user.user_metadata?.name || user.email?.split('@')[0],
                  avatar_url: user.user_metadata?.avatar_url
                }} />
              ) : (
                <Link href="/login" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                  Entrar
                </Link>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700 py-4 px-4">
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">🏠</span>
              <span className="text-sm font-medium">Home</span>
            </Link>
            <Link
              href="/subjects"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/subjects")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">📚</span>
              <span className="text-sm font-medium">Matérias</span>
            </Link>
            <Link
              href="/concursos"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/concursos")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">🎓</span>
              <span className="text-sm font-medium">Concursos</span>
            </Link>
            <Link
              href="/search"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/search")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">🔍</span>
              <span className="text-sm font-medium">Buscar</span>
            </Link>
            <Link
              href="/tutor"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/tutor")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">🤖</span>
              <span className="text-sm font-medium">IA</span>
            </Link>
            <Link
              href="/chat"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/chat")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">💬</span>
              <span className="text-sm font-medium">Chat</span>
            </Link>
            <Link
              href="/upload-pdf"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/upload-pdf")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">📄</span>
              <span className="text-sm font-medium">PDF</span>
            </Link>
            <Link
              href="/perfil"
              className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${
                isActive("/perfil")
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-2xl">👤</span>
              <span className="text-sm font-medium">Perfil</span>
            </Link>
            
            {!loading && !isAuthenticated && (
              <Link
                href="/login"
                className="flex flex-col items-center gap-2 p-4 rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-2xl">🔐</span>
                <span className="text-sm font-medium">Entrar</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
