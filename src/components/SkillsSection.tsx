import {
  BookOpen,
  Code2,
  Globe,
  Layers,
  Palette,
  Sparkles,
} from 'lucide-react';
import {motion} from 'motion/react';
import type {ReactNode} from 'react';
import {LANGUAGES, SOFT_SKILLS, TECHNICAL_SKILLS} from '../data/portfolio';

const CATEGORY_ICONS: Record<string, ReactNode> = {
  'web-dev': <Code2 className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />,
  'systems-platforms': (
    <Layers className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
  ),
  'design-creativity': (
    <Palette className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
  ),
  'education-tech': (
    <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
  ),
};

export function SkillsSection() {
  return (
    <section
      id="competencias"
      className="border-b border-slate-200 bg-slate-50/70 py-16 transition-colors duration-200 sm:py-24 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Domínio Técnico &amp; Humano
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-4xl dark:text-white">
            Competências Técnicas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Conjunto de tecnologias, plataformas, ferramentas criativas e competências pedagógicas aplicadas no desenvolvimento web e no ensino.
          </p>
        </div>

        {/* Technical Skills Grid (Zero fabricated percentages) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECHNICAL_SKILLS.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-300 sm:p-7 dark:border-slate-800 dark:bg-[#0D1C34] dark:hover:border-blue-700"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-[#0A192F]">
                  {CATEGORY_ICONS[category.id]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#0A192F] dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills & Languages split */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-12 lg:grid-cols-12 dark:border-slate-800">
          {/* Competências Pessoais */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Competências Transversais</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A192F] dark:text-white">
              Competências Pessoais
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
              {SOFT_SKILLS.map((skill, idx) => (
                <div
                  key={skill}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-4 transition-colors duration-150 hover:border-blue-300 dark:border-slate-800 dark:bg-[#0D1C34] dark:hover:border-blue-700"
                >
                  <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                    0{idx + 1}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                    {skill}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Idiomas */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Comunicação</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A192F] dark:text-white">
              Idiomas
            </h3>

            <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0D1C34]">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between px-5 py-4"
                >
                  <span className="text-base font-semibold text-[#0A192F] dark:text-white">
                    {lang.name}
                  </span>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
