import {Printer, X} from 'lucide-react';
import {useEffect} from 'react';
import {
  ACHIEVEMENT,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  TECHNICAL_SKILLS,
} from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({open, onClose}: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071121]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#0B172A] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-[#0B172A]/95">
          <div>
            <h2
              id="cv-modal-title"
              className="font-display text-lg font-bold text-[#0A192F] dark:text-white"
            >
              Currículo Digital Interativo
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pronto para impressão ou exportação em PDF pelo navegador
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Guardar / Imprimir PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar currículo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="space-y-8 p-6 sm:p-10">
          <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0A192F] dark:text-white">
              {PROFILE.fullName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
              {PROFILE.fullTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{PROFILE.phone}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.email}</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-wide text-[#0A192F] uppercase dark:text-blue-400">
              Formação Académica
            </h4>
            <ul className="mt-3 space-y-3">
              {EDUCATION.map((edu) => (
                <li
                  key={edu.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                >
                  <div>
                    <span className="font-semibold text-[#0A192F] dark:text-white">
                      {edu.degree}
                    </span>{' '}
                    <span className="text-slate-600 dark:text-slate-300">
                      — {edu.institution}
                    </span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold tracking-wide text-[#0A192F] uppercase dark:text-blue-400">
              Experiência Profissional
            </h4>
            <div className="mt-3 space-y-5">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-[#0A192F] dark:text-white">
                      {exp.role} ·{' '}
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {exp.organization}
                      </span>
                    </p>
                    <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-bold tracking-wide text-[#0A192F] uppercase dark:text-blue-400">
                Projeto Principal &amp; Distinção
              </h4>
              <p className="mt-2 text-sm font-semibold text-[#0A192F] dark:text-white">
                {PROJECTS[0].title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {PROJECTS[0].description}
              </p>
              <p className="mt-3 text-xs font-semibold text-[#0A192F] dark:text-white">
                {ACHIEVEMENT.title} — {ACHIEVEMENT.institution} ({ACHIEVEMENT.year})
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold tracking-wide text-[#0A192F] uppercase dark:text-blue-400">
                Competências &amp; Idiomas
              </h4>
              <div className="mt-2 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {TECHNICAL_SKILLS.map((cat) => (
                  <p key={cat.id}>
                    <span className="font-semibold text-[#0A192F] dark:text-white">
                      {cat.title}:
                    </span>{' '}
                    {cat.items.join(', ')}
                  </p>
                ))}
                <p>
                  <span className="font-semibold text-[#0A192F] dark:text-white">
                    Competências Pessoais:
                  </span>{' '}
                  {SOFT_SKILLS.join(', ')}
                </p>
                <p>
                  <span className="font-semibold text-[#0A192F] dark:text-white">
                    Idiomas:
                  </span>{' '}
                  {LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
