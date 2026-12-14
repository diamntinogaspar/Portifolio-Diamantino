import {
  ArrowDownRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {PROFILE} from '../data/portfolio';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  cvAvailable: boolean;
  onOpenCvModal: () => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  cvAvailable,
  onOpenCvModal,
}: HeroSectionProps) {
  const [photoError, setPhotoError] = useState(false);
  const showPhoto = Boolean(PROFILE.photoUrl) && !photoError;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-14 transition-colors duration-200 sm:pt-14 sm:pb-20 dark:border-slate-800/80 dark:bg-[#071121]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top utility line: unboxed location metadata + theme toggle */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800/70">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>Tecnologias Educacionais</span>
            <span aria-hidden="true">·</span>
            <span>Portefólio Profissional</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
            }
            className="no-print inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>Modo Claro</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#0A192F]" aria-hidden="true" />
                <span>Modo Escuro</span>
              </>
            )}
          </button>
        </div>

        {/* 2-column hero split with balanced heights */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400">
                {PROFILE.headline}
              </p>

              <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-balance text-[#0A192F] dark:text-white">
                {PROFILE.fullName}
              </h1>

              <p className="mt-6 max-w-2xl text-xl font-semibold leading-snug text-slate-800 sm:text-2xl dark:text-slate-100">
                “{PROFILE.tagline}”
              </p>

              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.intro}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Primary action buttons */}
              <div className="no-print flex flex-wrap items-center gap-3">
                <a
                  href="#projetos"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <span>Explorar projetos</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contactos"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A192F] whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0A192F] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
                >
                  <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Entrar em contacto</span>
                </a>

                {cvAvailable ? (
                  <a
                    href={PROFILE.cvPdfPath}
                    download="CV-Diamantino-Jorge-Mango-Gaspar.pdf"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Descarregar CV (PDF)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenCvModal}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Currículo Digital (PDF)</span>
                  </button>
                )}
              </div>

              {/* Social & direct profile links */}
              <div className="no-print flex flex-wrap items-center gap-6 border-t border-slate-100 pt-5 dark:border-slate-800/70">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <MessageCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span className="font-mono tabular-nums">WhatsApp {PROFILE.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: Reserved professional portrait frame */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#0A192F] p-6 text-white shadow-sm sm:p-8 dark:border-slate-800">
              {showPhoto ? (
                <>
                  <img
                    src={PROFILE.photoUrl}
                    alt={`Fotografia profissional de ${PROFILE.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#071121]/70 via-transparent to-[#071121]/90" />
                </>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.24), transparent 52%), linear-gradient(180deg, rgba(10, 25, 47, 0.96) 0%, rgba(7, 17, 33, 1) 100%)',
                  }}
                />
              )}

              <div className="relative z-10 flex items-center justify-between text-xs font-medium text-white/90">
                <span>Retrato Profissional</span>
                <span className="font-mono tabular-nums text-blue-200">Lubango · AO</span>
              </div>

              {!showPhoto && (
                <div className="relative z-10 my-8 flex flex-col items-center justify-center py-6 text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blue-400/30 bg-white/5 shadow-inner backdrop-blur-sm">
                    <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                      {PROFILE.initials}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-xs text-slate-300">
                    <User className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>Espaço reservado para fotografia oficial</span>
                  </div>
                </div>
              )}

              <div className="relative z-10 border-t border-white/15 pt-5">
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {PROFILE.fullTitle}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual highlights strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="bg-slate-50 px-5 py-4 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Formação Contínua
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
              Mestrando em Direção Estratégica de TI
            </p>
          </div>
          <div className="bg-slate-50 px-5 py-4 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Docência Universitária e Técnica
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
              Agregação Pedagógica &amp; Ensino
            </p>
          </div>
          <div className="bg-slate-50 px-5 py-4 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Distinção Académica
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
              1.º Lugar Maratona de Programação (2019)
            </p>
          </div>
          <div className="bg-slate-50 px-5 py-4 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Atuação Profissional
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
              Engenharia Web &amp; Tecnologias Educacionais
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
