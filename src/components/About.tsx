import React from 'react';
import {
  Compass,
  Users,
  ShieldCheck,
  Linkedin,
  ArrowUpRight,
  Cpu,
  Megaphone,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const About: React.FC = () => {
  const officialValues = [
    {
      title: 'Innovación',
      icon: Compass,
      description:
        'Resolvemos problemas complejos creando mejores soluciones tecnológicas y de IA para la industria y las personas.',
    },
    {
      title: 'Inclusividad',
      icon: Users,
      description:
        'Tecnología clara y accesible para todos —no solo para expertos— que potencia el trabajo diario.',
    },
    {
      title: 'Respeto',
      icon: ShieldCheck,
      description:
        'Publicidad útil no invasiva y protección rigurosa de la privacidad, el tiempo y los datos de cada usuario.',
    },
  ];

  const leaders = [
    {
      ...siteConfig.leadership.technical,
      icon: Cpu,
      accentBg: 'bg-[#16221F]',
      accentIcon: 'text-[#FF6B35]',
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
      className="py-12 sm:py-16 bg-[#F8F6F1] text-[#16221F] border-t border-[#EAE5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Top Row: Identity + Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
              Sobre JIVOTECK · Liderazgo y Valores
            </span>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] text-[#16221F] leading-[1.15] tracking-[-0.025em] font-semibold">
              Ingeniería industrial real y estrategia de marketing bajo un mismo liderazgo.
            </h2>

            <p className="text-sm text-[#16221F]/80 leading-relaxed">
              Desde Aguascalientes, México, unimos más de 11 años de experiencia en planta
              y automatización con dirección estratégica de marketing para crear tecnología
              e IA aplicada que conecta con el mercado.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#16221F] text-white border border-white/10 space-y-3 shadow-pine-glass">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FF6B35] uppercase block">
                Nuestra filosofía
              </span>

              <blockquote className="font-display text-xl sm:text-2xl text-white font-medium leading-snug tracking-[-0.015em]">
                «Conectamos la tecnología y la innovación para hacerlas accesibles a
                todos.»
              </blockquote>

              <p className="text-xs text-white/75 leading-relaxed">
                Cada plataforma, agente de IA y canal comercial simplifica decisiones
                reales con ética, claridad técnica y respeto al usuario.
              </p>
            </div>
          </div>
        </div>

        {/* Compact Dual Executive Leadership Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {leaders.map((leader) => {
            const Icon = leader.icon;
            return (
              <div
                key={leader.name}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${leader.accentBg} flex items-center justify-center shrink-0`}
                      >
                        <Icon className={`w-4 h-4 ${leader.accentIcon}`} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#16221F] tracking-tight">
                          {leader.name}
                        </h3>
                        <p className="text-xs font-medium text-[#FF6B35]">{leader.role}</p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wide ${leader.badgeStyle}`}
                    >
                      {leader.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#16221F]/80 leading-relaxed">
                    {leader.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {leader.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E5E0D5] text-[11px] font-medium text-[#16221F]/85"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EAE5DC]">
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16221F] hover:bg-[#FF6B35] text-white text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver perfil en LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact 3-Column Values Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {officialValues.map((val, idx) => {
            const Icon = val.icon;
            const iconBg = idx === 1 ? 'bg-[#2F5F50]' : 'bg-[#16221F]';
            const iconColor = idx === 1 ? 'text-white' : 'text-[#FF6B35]';
            return (
              <div
                key={val.title}
                className="p-5 rounded-2xl bg-white border border-[#E5E0D5] shadow-jivo-card flex items-start gap-3.5"
              >
                <div
                  className={`w-9 h-9 rounded-xl ${iconBg} text-white flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <Icon className={`w-4 h-4 ${iconColor}`} aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-[#16221F] tracking-tight">
                    {val.title}
                  </h3>
                  <p className="text-xs text-[#16221F]/75 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
