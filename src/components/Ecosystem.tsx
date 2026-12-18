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
        'Estructura digital en diseño funcional para dar soporte a procesos empresariales (en validación interna; no emite constancias).',
    },
    {
      index: '04',
      stage: 'En prototipado',
      progress: 35,
      icon: Calculator,
      name: 'Calculadora de precios',
      category: 'Inteligencia comercial',
      description:
        'Motor analítico en estructuración para apoyar la estimación de costos, márgenes y decisiones operativas.',
    },
  ];

  return (
    <section
      id="portafolio"
      className="py-12 sm:py-16 bg-[#0F1715] text-white relative overflow-hidden border-t border-white/10"
    >
      <div
        className="absolute -bottom-40 right-1/4 w-[480px] h-[480px] rounded-full bg-[#2F5F50]/20 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
        {/* Executive Portfolio Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
              Proyectos Tecnológicos de Valor
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-white tracking-[-0.025em] leading-[1.15]">
              Respaldo real: tecnología e IA ya funcionando hoy.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-white/70 max-w-md leading-relaxed">
            Plataformas propias en operación e iniciativas internas que demuestran nuestra
            capacidad técnica y de IA aplicada.
          </p>
        </div>

        {/* 2-Column Side-by-Side Flagship Active Projects (Saves huge vertical scroll!) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Project 01: Industrialpedia */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1D2E2A] to-[#16221F] border border-white/15 p-6 sm:p-7 shadow-pine-glass flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono text-white/55">PROYECTO 01</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2F5F50]/35 border border-[#3D7A67]/60 text-[11px] font-medium text-[#F8F6F1]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3D7A67]" />
                    <span>En operación</span>
                  </span>
                </div>
                <span className="text-[11px] text-white/65">Plataforma B2B</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F1715] border border-white/15 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-[#FF6B35]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    Industrialpedia
                  </h3>
                  <span className="text-xs font-mono text-white/60">
                    industrialpedia.com.mx
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {siteConfig.industrialpedia.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-1 rounded-full bg-[#0F1715]/80 border border-white/10 text-[11px] text-white/85">
                  Datos estructurados
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#0F1715]/80 border border-white/10 text-[11px] text-white/85">
                  Motor determinístico
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#0F1715]/80 border border-white/10 text-[11px] text-white/85">
                  Canal B2B contextual
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
              <a
                href={siteConfig.industrialpedia.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-full bg-[#FF6B35] hover:bg-[#E85A24] text-white text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-1.5 shadow-orange-glow transition-colors"
              >
                <span>Visitar plataforma</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="#contacto"
                className="py-2.5 px-4 rounded-full bg-[#0F1715]/80 hover:bg-[#0F1715] border border-white/15 text-[#F8F6F1] text-xs font-semibold tracking-wide inline-flex items-center justify-center transition-colors"
              >
                Posicionar marca
              </a>
            </div>
          </div>

          {/* Project 02: Oficina por Voz */}
          <div className="rounded-3xl bg-gradient-to-br from-[#1A2B26] to-[#16221F] border border-white/15 p-6 sm:p-7 shadow-pine-glass flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono text-white/55">PROYECTO 02</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2F5F50]/35 border border-[#3D7A67]/60 text-[11px] font-medium text-[#F8F6F1]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3D7A67]" />
                    <span>Aplicación activa</span>
                  </span>
                </div>
                <span className="text-[11px] text-white/65">IA & Accesibilidad</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F1715] border border-white/15 flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5 text-[#FF6B35]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                    {siteConfig.oficinaPorVoz.title}
                  </h3>
                  <span className="text-xs font-mono text-white/60">
                    Agentes para todos · Deskathon 2026
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {siteConfig.oficinaPorVoz.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-1 rounded-full bg-[#0F1715]/80 border border-white/10 text-[11px] text-white/85">
                  IA con control humano
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#0F1715]/80 border border-white/10 text-[11px] text-white/85">
                  Excel & Word unificados
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#0F1715]/80 border border-white/10 text-[11px] text-white/85">
                  13 plantillas MRO/oficina
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
              <a
                href={siteConfig.oficinaPorVoz.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-full bg-[#FF6B35] hover:bg-[#E85A24] text-white text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-1.5 shadow-orange-glow transition-colors"
              >
                <span>Probar Oficina por Voz</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.oficinaPorVoz.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full bg-[#0F1715]/80 hover:bg-[#0F1715] border border-white/15 text-[#F8F6F1] text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-1 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact Bottom 3-Column Roadmap & Corporate Alliances */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projectsInDevelopment.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.name}
                className="p-5 rounded-3xl bg-[#16221F] border border-white/15 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#0F1715] border border-white/15 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-white tracking-tight">
                        {v.name}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-white/60 whitespace-nowrap">
                      {v.stage}
                    </span>
                  </div>

                  <p className="text-xs text-white/75 leading-relaxed">{v.description}</p>
                </div>

                <div className="space-y-1 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/50 uppercase">
                    <span>{v.category}</span>
                    <span>INICIATIVA {v.index}</span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#FF6B35] rounded-full"
                      style={{ width: `${v.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Corporate Co-Creation Card */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-[#1D2E2A] to-[#16221F] border border-[#FF6B35]/35 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
                  <span className="text-[10px] font-mono font-semibold text-[#FF6B35] uppercase">
                    Alianzas B2B
                  </span>
                </div>
              </div>

              <h3 className="font-display text-base font-semibold text-white tracking-tight">
                ¿Tienes un reto tecnológico o comercial?
              </h3>

              <p className="text-xs text-white/80 leading-relaxed">
                Co-creamos plataformas digitales, flujos con IA confiable y estrategias de
                posicionamiento B2B a medida.
              </p>
            </div>

            <a
              href="#contacto"
              className="w-full py-2.5 px-4 rounded-full bg-[#0F1715] hover:bg-[#FF6B35] border border-white/15 hover:border-[#FF6B35] text-white text-xs font-semibold tracking-wide inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Platicar sobre tu proyecto</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
