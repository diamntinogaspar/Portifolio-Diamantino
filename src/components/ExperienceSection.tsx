import {Award, Briefcase, Check} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {ACHIEVEMENT, EXPERIENCE} from '../data/portfolio';

export function ExperienceSection() {
  const [awardImgError, setAwardImgError] = useState(false);

  return (
    <section
      id="experiencia"
      className="border-b border-slate-200 bg-slate-50/70 py-16 transition-colors duration-200 sm:py-24 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Trajetória Profissional
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-4xl dark:text-white">
            Experiência Profissional
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Atuação direta no ensino de informática, preparação didática, suporte técnico e manutenção de sistemas.
          </p>
        </div>

        {/* Experience cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCE.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 sm:p-8 dark:border-slate-800 dark:bg-[#0D1C34] dark:hover:border-blue-700"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                    <Briefcase className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    {exp.organization}
                  </span>
                  <span className="font-mono tabular-nums">{exp.period}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A192F] dark:text-white">
                  {exp.role}
                </h3>

                <p className="mt-5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Responsabilidades
                </p>

                <ul className="mt-3 space-y-2.5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Highlighted Academic Achievement */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0A192F] text-white shadow-sm"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-300">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Conquista Académica</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{ACHIEVEMENT.year}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
                {ACHIEVEMENT.title} — {ACHIEVEMENT.institution}
              </h3>

              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-300">
                {ACHIEVEMENT.description}
              </p>
            </div>

            <div className="relative min-h-[240px] border-t border-white/10 lg:col-span-5 lg:border-t-0 lg:border-l">
              {!awardImgError ? (
                <img
                  src={ACHIEVEMENT.image}
                  alt={ACHIEVEMENT.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setAwardImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-[#0D2140] p-8 text-center">
                  <Award className="h-12 w-12 text-blue-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    Maratona de Programação {ACHIEVEMENT.year}
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
