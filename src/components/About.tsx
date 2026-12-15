import React from 'react';
import {
  Compass,
  Users,
  ShieldCheck,
  Linkedin,
  ArrowUpRight,
  Cpu,
  Megaphone,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const About: React.FC = () => {
  const officialValues = [
    {
      title: 'Innovación',
      icon: Compass,
      description:
        'Nos mueve la curiosidad, el deseo de resolver problemas complejos y la convicción de crear mejores soluciones tecnológicas y de IA para la industria y las personas.',
    },
    {
      title: 'Inclusividad',
      icon: Users,
      description:
        'La tecnología debe ser para todos, no solo para expertos. Diseñamos herramientas claras y accesibles que potencian el trabajo diario de cualquier usuario.',
    },
    {
      title: 'Respeto',
      icon: ShieldCheck,
      description:
        'Cuidamos el tiempo, la privacidad y la confianza de cada usuario. Impulsamos publicidad útil no invasiva y protegemos los datos personales con rigor.',
    },
  ];

  const leaders = [
    {
      ...siteConfig.leadership.technical,
      icon: Cpu,
      accentBg: 'bg-[#16221F]',
      accentIcon: 'text-[#C2410C]',
      badgeStyle: 'bg-[#16221F] text-white',
    },
    {
      ...siteConfig.leadership.marketing,
      icon: Megaphone,
      accentBg: 'bg-[#2F5F50]',
      accentIcon: 'text-white',
      badgeStyle: 'bg-[#2F5F50] text-white',
    },
  ];

  return (
    <section
      id="nosotros"
      className="py-20 sm:py-28 bg-[#F8F6F1] text-[#16221F] border-t border-[#EAE5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#C2410C] uppercase block">
              Sobre JIVOTECK
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] text-[#16221F] leading-[1.14] tracking-[-0.025em] font-semibold">
              Ingeniería industrial real y estrategia de marketing bajo un mismo liderazgo.
            </h2>

            <p className="text-base sm:text-lg text-[#16221F]/80 leading-relaxed">
              Desde Aguascalientes, México, unimos más de 10 años de experiencia en
              planta y automatización con dirección estratégica de marketing para crear
              tecnología e IA aplicada que verdaderamente conecta con el mercado.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#16221F] text-white border border-white/10 space-y-5 shadow-pine-glass">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C2410C] uppercase block">
                Nuestra filosofía
              </span>

              <blockquote className="font-display text-2xl sm:text-[1.7rem] text-white font-medium leading-snug tracking-[-0.015em]">
                «Conectamos la tecnología y la innovación para hacerlas accesibles a
                todos.»
              </blockquote>

              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Cada plataforma, cada agente de inteligencia artificial y cada canal
                comercial que desarrollamos busca simplificar decisiones reales con ética,
                claridad técnica y respeto absoluto al usuario.
              </p>
            </div>
          </div>
        </div>

        {/* Dual Executive Leadership: Engineering/Industrial (+10 yrs) + Marketing */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D8D2C6] pb-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#2F5F50] uppercase block">
                Liderazgo y Respaldo Profesional
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#16221F] tracking-tight">
                Quiénes respaldan cada solución
              </h3>
            </div>
            <p className="text-xs text-[#16221F]/70 max-w-md leading-relaxed">
              Dos pilares complementarios que dan solidez a cada proyecto: criterio real
              en industria y automatización junto a visión estratégica de marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {leaders.map((leader) => {
              const Icon = leader.icon;
              return (
                <div
                  key={leader.name}
                  className="p-7 sm:p-8 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-2xl ${leader.accentBg} flex items-center justify-center shrink-0`}
                      >
                        <Icon className={`w-5 h-5 ${leader.accentIcon}`} aria-hidden="true" />
                      </div>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wide ${leader.badgeStyle}`}
                      >
                        {leader.badge}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display text-2xl font-semibold text-[#16221F] tracking-tight">
                        {leader.name}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-[#C2410C] mt-0.5">
                        {leader.role}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#16221F]/80 leading-relaxed">
                      {leader.summary}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-[#EAE5DC]">
                      {leader.specialties.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 text-xs text-[#16221F]/80 font-medium"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#2F5F50] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#EAE5DC]">
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#16221F] hover:bg-[#C2410C] text-white text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                    >
                      <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ver trayectoria en LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {officialValues.map((val, idx) => {
            const Icon = val.icon;
            const iconBg = idx === 1 ? 'bg-[#2F5F50]' : 'bg-[#16221F]';
            const iconColor = idx === 1 ? 'text-white' : 'text-[#C2410C]';
            return (
              <div
                key={val.title}
                className="p-7 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card space-y-4"
              >
                <div
                  className={`w-10 h-10 rounded-2xl ${iconBg} text-white flex items-center justify-center`}
                >
                  <Icon className={`w-4 h-4 ${iconColor}`} aria-hidden="true" />
                </div>

                <h3 className="font-display text-xl font-semibold text-[#16221F] tracking-tight">
                  {val.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
