import {Github, Linkedin, MessageCircle, Moon, Sun} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Footer({theme, onToggleTheme}: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-[#0A192F] py-12 text-slate-300 dark:border-slate-800 dark:bg-[#050D1A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-extrabold tracking-wide text-white uppercase">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Engenharia Informática | Educação | Tecnologia
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-400 hover:text-blue-300"
            >
              <MessageCircle className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-400 hover:text-blue-300"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-400 hover:text-blue-300"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-400 hover:text-blue-300"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                  <span>Modo Claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                  <span>Modo Escuro</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.fullName}. Todos os direitos reservados.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
