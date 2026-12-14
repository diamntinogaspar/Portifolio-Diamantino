import {GraduationCap} from 'lucide-react';
import {motion} from 'motion/react';
import {EDUCATION} from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="formacao"
      className="border-b border-slate-200 bg-white py-16 transition-colors duration-200 sm:py-24 dark:border-slate-800/80 dark:bg-[#071121]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Percurso Académico
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-4xl dark:text-white">
            Formação Académica
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Base sólida em Engenharia Informática complementada por qualificação pedagógica universitária e formação executiva em direção estratégica de TI.
          </p>
        </div>

        {/* Modern architectural timeline */}
        <ol className="relative mt-12 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-5 before:w-px before:bg-slate-200 sm:before:left-6 dark:before:bg-slate-800">
          {EDUCATION.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.35,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative pl-14 sm:pl-16"
            >
              <span
                aria-hidden="true"
                className={`absolute top-5 left-2.5 flex h-5 w-5 items-center justify-center rounded-full border sm:left-3.5 ${
                  item.current
                    ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-[#0B172A] dark:text-slate-300'
                }`}
              >
                <GraduationCap className="h-3 w-3" />
              </span>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-[#0B172A] dark:hover:border-blue-700 dark:hover:bg-[#0E1E36]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.institution}</span>
                    {item.current && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          Em curso
                        </span>
                      </>
                    )}
                  </div>

                  <span className="font-mono text-xs font-medium tabular-nums text-slate-600 dark:text-slate-300">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-[#0A192F] sm:text-xl dark:text-white">
                  {item.degree}
                </h3>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
