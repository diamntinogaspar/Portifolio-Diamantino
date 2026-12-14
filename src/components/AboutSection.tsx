import {Compass, MonitorSmartphone} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {ABOUT_PARAGRAPHS, PROFESSIONAL_VALUES, PROFILE} from '../data/portfolio';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="sobre"
      className="border-b border-slate-200 bg-slate-50/70 py-16 transition-colors duration-200 sm:py-24 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Perfil Biográfico
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-4xl dark:text-white">
            Sobre Mim
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial workspace photo */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-[#0A192F] dark:border-slate-800">
              {!imgError ? (
                <img
                  src={PROFILE.workspaceImage}
                  alt={PROFILE.workspaceImageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#0A192F] to-[#132A4E] p-8 text-center text-white">
                  <MonitorSmartphone className="h-10 w-10 text-blue-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold">
                    Engenharia, Docência &amp; Tecnologias Educacionais
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071121]/90 via-[#071121]/45 to-transparent p-5">
                <p className="text-xs font-medium text-slate-200">
                  {PROFILE.fullName} — Engenharia Informática &amp; Docência
                </p>
              </div>
            </div>
          </motion.div>

          {/* Structured biographical narrative */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center space-y-5 lg:col-span-7"
          >
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[68ch] text-base leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Áreas de Foco
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                  Docência, Desenvolvimento Web, Design Gráfico e Suporte Informático
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Interesse Estratégico
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                  Inovação e Tecnologias Aplicadas à Educação
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Professional Values */}
        <div className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
            <Compass className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3>Valores Profissionais</h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROFESSIONAL_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-blue-300 dark:border-slate-800 dark:bg-[#0D1C34] dark:hover:border-blue-700"
              >
                <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                  0{idx + 1}.
                </span>
                <h4 className="mt-2 font-display text-base font-bold text-[#0A192F] dark:text-white">
                  {value.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
