import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

export function ContactSection() {
  return (
    <section
      id="contactos"
      className="bg-white py-16 transition-colors duration-200 sm:py-24 dark:bg-[#071121]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Disponível para Colaboração
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[#0A192F] sm:text-4xl dark:text-white">
            Entrar em Contacto
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Aberto a oportunidades na docência, desenvolvimento web, consultoria tecnológica e projetos em tecnologias educacionais.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left column: Direct contact details */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0B172A]">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0A192F] dark:text-white">
                Informações de Contacto
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <a
                  href={`tel:${PROFILE.phone.replaceAll(' ', '')}`}
                  className="flex items-start gap-3.5 text-sm text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Telefone
                    </p>
                    <p className="font-mono font-semibold tabular-nums text-[#0A192F] dark:text-white">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 text-sm text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      WhatsApp
                    </p>
                    <p className="font-mono font-semibold tabular-nums text-[#0A192F] dark:text-white">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-start gap-3.5 text-sm text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      E-mail
                    </p>
                    <p className="font-semibold break-all text-[#0A192F] dark:text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-sm text-slate-700 dark:text-slate-300">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Localização
                    </p>
                    <p className="font-semibold text-[#0A192F] dark:text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Redes Profissionais
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-400"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Direct communication actions */}
          <div className="no-print flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0A192F] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-blue-300">
                Atendimento Direto
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                Converse Diretamente Comigo
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Para convites académicos, oportunidades profissionais ou parcerias em desenvolvimento web e tecnologias educacionais, escolha o canal mais conveniente.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Conversar no WhatsApp</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4 text-blue-300" aria-hidden="true" />
                <span>Enviar E-mail</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
