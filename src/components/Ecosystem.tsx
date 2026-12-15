import React from 'react';
import {
  ArrowUpRight,
  Layers,
  Mic,
  Cpu,
  Calculator,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const Ecosystem: React.FC = () => {
  const projectsInDevelopment = [
    {
      index: '03',
      stage: 'En arquitectura',
      progress: 50,
      icon: Cpu,
      name: 'DC3',
      category: 'Plataforma operativa',
      description:
        'Iniciativa tecnológica propia en fase de diseño funcional y arquitectura digital para dar soporte estructurado a procesos empresariales.',
      note: 'En validación interna; actualmente no emite constancias ni certificaciones.',
    },
    {
      index: '04',
      stage: 'En prototipado',
      progress: 35,
      icon: Calculator,
      name: 'Calculadora de precios',
      category: 'Inteligencia comercial',
      description:
        'Motor analítico en desarrollo para apoyar la estimación de costos, márgenes y decisiones operativas con mayor precisión.',
      note: 'Fase de prototipado técnico; sujeta a validación formal antes de lanzamiento.',
    },
  ];

  return (
    <section
      id="portafolio"
      className="py-20 sm:py-28 bg-[#0F1715] text-white relative overflow-hidden border-t border-white/10"
    >
      {/* Subtle Harmonized Glow */}
      <div
        className="absolute -bottom-40 right-1/4 w-[520px] h-[520px] rounded-full bg-[#2F5F50]/20 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14 sm:space-y-16">
        {/* Executive Portfolio Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#C2410C] uppercase block">
              Proyectos Tecnológicos de Valor
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-white tracking-[-0.025em] leading-[1.14]">
              Respaldo real: tecnología e IA ya funcionando hoy.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-white/10">
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Nuestra mejor carta de presentación son las plataformas propias que ya
              resuelven consultas técnicas industriales y productividad asistida por
              inteligencia artificial.
            </p>
          </div>
        </div>

        {/* Flagship Active Projects: Industrialpedia & Oficina por Voz */}
        <div className="space-y-6">
          {/* Solution 01: Industrialpedia */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1D2E2A] to-[#16221F] border border-white/15 p-7 sm:p-10 shadow-pine-glass">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono text-white/55">
                    PROYECTO 01
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F5F50]/35 border border-[#3D7A67]/60 text-[11px] font-medium text-[#F8F6F1]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3D7A67]" />
                    <span>En operación</span>
                  </span>
                  <span className="text-[11px] text-white/70">
                    Plataforma vertical B2B
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#0F1715] border border-white/15 flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                      Industrialpedia
                    </h3>
                    <span className="text-xs font-mono text-white/65">
                      industrialpedia.com.mx
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {siteConfig.industrialpedia.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-[#0F1715]/70 border border-white/10">
                    <span className="block text-xs font-semibold text-white">
                      Datos estructurados
                    </span>
                    <span className="block text-[11px] text-white/65 mt-0.5">
                      Búsqueda y hojas técnicas
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0F1715]/70 border border-white/10">
                    <span className="block text-xs font-semibold text-white">
                      Motor determinístico
                    </span>
                    <span className="block text-[11px] text-white/65 mt-0.5">
                      Comparación técnica confiable
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0F1715]/70 border border-white/10">
                    <span className="block text-xs font-semibold text-white">
                      Canal B2B contextual
                    </span>
                    <span className="block text-[11px] text-white/65 mt-0.5">
                      Presencia comercial no invasiva (en preparación)
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
                <div className="space-y-1 lg:text-right">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-white/55">
                    Valor entregado
                  </span>
                  <p className="text-sm font-medium text-[#F8F6F1]">
                    Reduce horas de búsqueda técnica en planta y conecta proveedores con
                    compradores en contexto real.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full">
                  <a
                    href={siteConfig.industrialpedia.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-6 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-2 shadow-orange-glow transition-colors"
                  >
                    <span>Visitar Industrialpedia</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contacto"
                    className="w-full py-3 px-6 rounded-full bg-[#0F1715]/80 hover:bg-[#0F1715] border border-white/15 text-[#F8F6F1] text-xs font-semibold tracking-wide inline-flex items-center justify-center transition-colors"
                  >
                    Posicionar mi marca aquí
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Solution 02: Oficina por Voz (IA & Tecnología Inclusiva) */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1A2B26] to-[#16221F] border border-white/15 p-7 sm:p-10 shadow-pine-glass">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono text-white/55">
                    PROYECTO 02
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F5F50]/35 border border-[#3D7A67]/60 text-[11px] font-medium text-[#F8F6F1]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3D7A67]" />
                    <span>Aplicación activa</span>
                  </span>
                  <span className="text-[11px] text-white/70">
                    IA Multi-Agente & Accesibilidad
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#0F1715] border border-white/15 flex items-center justify-center shrink-0">
                    <Mic className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                      {siteConfig.oficinaPorVoz.title}
                    </h3>
                    <span className="text-xs font-mono text-white/65">
                      Agentes para todos · Deskathon 2026
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {siteConfig.oficinaPorVoz.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-[#0F1715]/70 border border-white/10">
                    <span className="block text-xs font-semibold text-white">
                      IA con control humano
                    </span>
                    <span className="block text-[11px] text-white/65 mt-0.5">
                      Dictado, auditoría y confirmación
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0F1715]/70 border border-white/10">
                    <span className="block text-xs font-semibold text-white">
                      Excel & Word unificados
                    </span>
                    <span className="block text-[11px] text-white/65 mt-0.5">
                      Exportación desde la misma revisión
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#0F1715]/70 border border-white/10">
                    <span className="block text-xs font-semibold text-white">
                      13 plantillas operativas
                    </span>
                    <span className="block text-[11px] text-white/65 mt-0.5">
                      Industria, MRO y oficina
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
                <div className="space-y-1 lg:text-right">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-white/55">
                    Prueba de confianza en IA
                  </span>
                  <p className="text-sm font-medium text-[#F8F6F1]">
                    Demuestra cómo aplicamos agentes de IA con reglas verificables para
                    resolver productividad real e inclusiva.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full">
                  <a
                    href={siteConfig.oficinaPorVoz.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-6 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-2 shadow-orange-glow transition-colors"
                  >
                    <span>Probar Oficina por Voz</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.oficinaPorVoz.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-6 rounded-full bg-[#0F1715]/80 hover:bg-[#0F1715] border border-white/15 text-[#F8F6F1] text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Ver arquitectura en GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Pipeline Grid (DC3, Calculadora & Alianzas Corporativas) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsInDevelopment.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.name}
                className="p-6 sm:p-7 rounded-3xl bg-[#16221F] border border-white/15 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#0F1715] border border-white/15 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono text-white/60">
                      INICIATIVA {v.index} · {v.stage}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-[#C2410C] font-medium block mb-1">
                      {v.category}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                      {v.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {v.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-white/55 uppercase">
                      <span>Madurez interna</span>
                      <span>{v.stage}</span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-[#FF6B35] rounded-full"
                        style={{ width: `${v.progress}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-white/55 leading-relaxed">{v.note}</p>
                </div>
              </div>
            );
          })}

          {/* Corporate Co-Creation Card */}
          <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#1D2E2A] to-[#16221F] border border-[#FF6B35]/35 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[#FF6B35]/15 border border-[#FF6B35]/35 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-[#FF6B35]">
                  ALIANZAS B2B
                </span>
              </div>

              <div>
                <span className="text-[11px] text-white/65 font-medium block mb-1">
                  Desarrollo conjunto y proyectos a medida
                </span>
                <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                  ¿Tu empresa tiene un reto que podemos resolver?
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Trabajamos con directivos, áreas operativas y marcas industriales para
                diseñar plataformas digitales, flujos con IA confiable y estrategias de
                crecimiento B2B.
              </p>
            </div>

            <a
              href="#contacto"
              className="w-full py-3 px-5 rounded-full bg-[#0F1715] hover:bg-[#C2410C] border border-white/15 hover:border-[#C2410C] text-white text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Platicar sobre tu proyecto</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
