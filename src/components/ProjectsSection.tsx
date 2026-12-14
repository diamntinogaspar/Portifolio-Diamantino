import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Eye,
  Github,
  Mail,
  X,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useEffect, useMemo, useState} from 'react';
import {PROJECTS} from '../data/portfolio';
import type {ProjectItem} from '../types/portfolio';

interface ProjectsSectionProps {
  onRequestProjectDemo: (projectTitle: string) => void;
}

export function ProjectsSection({onRequestProjectDemo}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return unique.length > 1 ? ['Todos', ...unique] : [];
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'Todos') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="projetos"
      className="border-b border-slate-200 bg-white py-16 transition-colors duration-200 sm:py-24 dark:border-slate-800/80 dark:bg-[#071121]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Inovação &amp; Engenharia Aplicada
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-4xl dark:text-white">
              Projetos Desenvolvidos
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Soluções tecnológicas orientadas para a resolução de problemas reais, com foco especial na interseção entre engenharia informática e educação.
            </p>
          </div>

          {/* Interactive filter tabs appear automatically when multiple categories exist */}
          {categories.length > 0 && (
            <div
              role="tablist"
              aria-label="Filtrar projetos por área"
              className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === category
                      ? 'bg-white text-[#0A192F] shadow-sm dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-[#0A192F] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 space-y-8">
          {visibleProjects.map((project) => {
            const imgFailed = Boolean(failedImages[project.id]);
            return (
              <motion.article
                key={project.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 transition-colors duration-200 hover:border-blue-300 dark:border-slate-800 dark:bg-[#0B172A] dark:hover:border-blue-700"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Visual showcase */}
                  <div className="relative min-h-[260px] overflow-hidden bg-[#0A192F] lg:col-span-6">
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => markImageFailed(project.id)}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#0A192F] via-[#102647] to-[#071121] p-8 text-center text-white">
                        <BrainCircuit className="h-12 w-12 text-blue-400" aria-hidden="true" />
                        <p className="mt-4 font-display text-lg font-bold">
                          {project.title}
                        </p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071121]/75 to-transparent" />
                  </div>

                  {/* Content & Confirmed Tech Stack */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {project.status}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-3xl dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.description}
                      </p>

                      <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Objetivo
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {project.objective}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Tecnologias e Conceitos Confirmados
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                          {project.technologies.map((tech, idx) => (
                            <span key={tech} className="inline-flex items-center gap-3">
                              {idx > 0 && (
                                <span
                                  aria-hidden="true"
                                  className="text-slate-300 dark:text-slate-600"
                                >
                                  /
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1.5">
                                <Cpu
                                  className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                                  aria-hidden="true"
                                />
                                {tech}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="no-print mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0A192F] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Explorar Detalhes</span>
                      </button>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A192F] whitespace-nowrap shrink-0 transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-400"
                        >
                          <span>Visualizar Projeto</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRequestProjectDemo(project.title)}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0A192F] whitespace-nowrap shrink-0 transition-colors hover:border-[#0A192F] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
                        >
                          <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                          <span>Solicitar Apresentação</span>
                        </button>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>Código</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Technical Overview Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071121]/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0B172A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-6 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {activeProject.status} · {activeProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#0A192F] dark:text-white"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Fechar janela do projeto"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0A192F] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {!failedImages[activeProject.id] && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0A192F] dark:border-slate-800">
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              )}

              <div>
                <h4 className="text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                  Descrição do Projeto
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                  Objetivo Pedagógico e Tecnológico
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeProject.objective}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#0A192F] dark:text-slate-100">
                  Aspetos-Chave
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span>Tecnologias:</span>
                  {activeProject.technologies.map((tech, idx) => (
                    <span key={tech} className="font-semibold text-[#0A192F] dark:text-white">
                      {idx > 0 ? `· ${tech}` : tech}
                    </span>
                  ))}
                </div>

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <span>Aceder ao Projeto</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeProject.title;
                      setActiveProject(null);
                      onRequestProjectDemo(title);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Pedir Demonstração</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
