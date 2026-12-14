import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {PROFILE} from '../data/portfolio';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  {label: 'Sobre', href: '#sobre'},
  {label: 'Formação', href: '#formacao'},
  {label: 'Experiência', href: '#experiencia'},
  {label: 'Projetos', href: '#projetos'},
  {label: 'Competências', href: '#competencias'},
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCvModal: () => void;
}

export function Navbar({theme, onToggleTheme, onOpenCvModal}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#071121]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-display text-base font-bold tracking-tight text-[#0A192F] whitespace-nowrap shrink-0 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:text-slate-100 dark:hover:text-blue-400"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0A192F] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:text-slate-300 dark:hover:text-white dark:after:bg-blue-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu button on <md) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contactos"
            className="hidden rounded-lg bg-[#0A192F] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:inline-flex dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Contactar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-slate-200 bg-white px-4 py-5 md:hidden dark:border-slate-800 dark:bg-[#0A192F]"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0A192F] dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contactos"
              onClick={handleNavClick}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-slate-800/70"
            >
              Contactos
            </a>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                setMobileOpen(false);
              }}
              className="min-h-[44px] flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCvModal();
              }}
              className="min-h-[44px] flex-1 rounded-lg bg-[#0A192F] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Currículo (PDF)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
