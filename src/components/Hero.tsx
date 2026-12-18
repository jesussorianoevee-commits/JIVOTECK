import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  TrendingUp,
  Layers,
} from 'lucide-react';
import { JivoteckEmblem } from './JivoteckLogo';

interface CorporatePillar {
  id: string;
  index: string;
  label: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: React.ElementType;
}

const CORPORATE_PILLARS: CorporatePillar[] = [
  {
    id: 'ai',
    index: '01',
    label: 'IA Aplicada & Software',
    title: 'Inteligencia artificial confiable y verificable',
    summary:
      'Agentes inteligentes, automatización y motores de datos con supervisión humana, precisión técnica y estricto resguardo de privacidad.',
    deliverables: ['Automatización controlada', 'Datos precisos'],
    icon: Cpu,
  },
  {
    id: 'marketing',
    index: '02',
    label: 'Marketing B2B Contextual',
    title: 'Posicionamiento comercial con intención real',
    summary:
      'Conectamos marcas, fabricantes y proveedores directamente con ingenieros, compradores y directivos cuando evalúan soluciones.',
    deliverables: ['Publicidad sin interrupciones', 'Tomadores de decisión'],
    icon: TrendingUp,
  },
  {
    id: 'solutions',
    index: '03',
    label: 'Plataformas & Adopción',
    title: 'Soluciones diseñadas para resolver en operación',
    summary:
      'Convertimos procesos complejos y datos dispersos en plataformas claras e inclusivas que cualquier equipo adopta de inmediato.',
    deliverables: ['Interfaces accesibles', 'Ahorro operativo'],
    icon: Layers,
  },
];

export const Hero: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string>('ai');
  const current =
    CORPORATE_PILLARS.find((p) => p.id === activePillar) || CORPORATE_PILLARS[0];

  return (
    <section
      id="inicio"
      className="relative pt-24 pb-12 md:pt-28 md:pb-16 bg-gradient-to-b from-[#0F1715] via-[#16221F] to-[#121D1A] text-white overflow-hidden"
    >
      {/* Harmonized Pine-Charcoal + Coral + Sage Ambient Lighting */}
      <div
        className="absolute -top-40 left-1/3 w-[680px] h-[380px] rounded-full bg-[#FF6B35]/10 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[480px] h-[380px] rounded-full bg-[#2F5F50]/20 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-pine-dots opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Corporate Persuasive Value Proposition */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D2E2A]/90 border border-white/15 backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B35]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#F8F6F1] uppercase">
                JIVOTECK · Innovación Tecnológica e IA Aplicada
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-semibold tracking-[-0.025em] leading-[1.09] text-white">
              Soluciones tecnológicas e{' '}
              <span className="text-[#FF6B35]">IA confiable</span> que resuelven retos
              reales de negocio.
            </h1>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal max-w-xl">
              En <strong className="text-white font-semibold">JIVOTECK</strong> combinamos{' '}
              <strong className="text-white font-semibold">
                más de 11 años de experiencia en automatización, diagnóstico de
                mantenimiento y áreas industriales
              </strong>{' '}
              con software propio, IA verificable y marketing B2B para resolver retos
              reales de operación y mercado.
            </p>

            {/* Persuasive Corporate CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#contacto"
                className="group bg-[#FF6B35] hover:bg-[#E85A24] text-white px-6 py-3 rounded-full font-semibold text-xs tracking-wide transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-orange-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <span>Hablar sobre tu necesidad</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#portafolio"
                className="bg-[#1D2E2A]/70 hover:bg-[#1D2E2A] text-[#F8F6F1] border border-white/15 px-6 py-3 rounded-full font-semibold text-xs tracking-wide transition-all duration-200 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                <span>Ver proyectos en operación</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
              </a>
            </div>

            {/* Executive Trust & Proof Strip */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-3">
              <div>
                <span className="block text-xs font-semibold text-white">
                  +11 Años Industria
                </span>
                <span className="block text-[11px] text-white/60 mt-0.5">
                  Automatización y planta
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-white">
                  IA con Criterio
                </span>
                <span className="block text-[11px] text-white/60 mt-0.5">
                  Control y precisión
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-white">
                  Enfoque B2B
                </span>
                <span className="block text-[11px] text-white/60 mt-0.5">
                  Marketing contextual
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Executive Solution Architecture */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-gradient-to-b from-[#1D2E2A] to-[#121D1A] border border-white/15 p-5 sm:p-6 shadow-pine-glass overflow-hidden">
              <div
                className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/70 to-transparent"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#0F1715] border border-white/15 flex items-center justify-center shrink-0">
                    <JivoteckEmblem className="w-5 h-5" color="#FFFFFF" showAccent />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-white tracking-tight">
                      Cómo Resolvemos en JIVOTECK
                    </span>
                    <span className="block text-[11px] text-white/60">
                      Ingeniería, IA aplicada y crecimiento B2B
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-white/60 whitespace-nowrap shrink-0">
                  {current.index} / 03
                </span>
              </div>

              {/* Interactive Stacked Pillar Selector */}
              <div
                className="space-y-2 my-4"
                role="tablist"
                aria-label="Pilares de solución JIVOTECK"
              >
                {CORPORATE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const isSelected = pillar.id === activePillar;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePillar(pillar.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] ${
                        isSelected
                          ? 'bg-[#0F1715]/90 border-[#FF6B35]/60 shadow-sm'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#FF6B35] text-white'
                                : 'bg-[#0F1715] text-white/70 border border-white/10'
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#F8F6F1]/65">
                              {pillar.label}
                            </span>
                            <span className="block text-sm font-semibold text-white leading-snug">
                              {pillar.title}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`text-xs font-mono shrink-0 ${
                            isSelected ? 'text-[#FF6B35]' : 'text-white/40'
                          }`}
                        >
                          {pillar.index}
                        </span>
                      </div>

                      {isSelected && (
                        <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-2">
                          <p className="text-xs text-white/80 leading-relaxed">
                            {pillar.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.deliverables.map((item) => (
                              <span
                                key={item}
                                className="px-2.5 py-0.5 rounded-full bg-[#1D2E2A] border border-white/10 text-[11px] text-[#F8F6F1]/90"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Footer note */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                <span>Aguascalientes, México</span>
                <a
                  href="#contacto"
                  className="text-white hover:text-[#FF6B35] font-medium inline-flex items-center gap-1 transition-colors"
                >
                  <span>Agendar conversación</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
