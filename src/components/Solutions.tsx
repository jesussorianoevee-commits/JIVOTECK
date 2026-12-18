import React, { useState } from 'react';
import {
  Target,
  Cpu,
  Users,
  ArrowUpRight,
  ArrowRight,
  Check,
  ShieldCheck,
} from 'lucide-react';

export const Solutions: React.FC = () => {
  const [focusTab, setFocusTab] = useState<'ai' | 'marketing' | 'product'>('ai');

  const thesisContent = {
    ai: {
      eyebrow: 'Inteligencia Artificial Confiable',
      title: 'IA para dar velocidad y claridad, con rigor técnico y control humano.',
      leftTitle: 'IA improvisada sin gobierno',
      leftPoints: [
        'Herramientas genéricas que alucinan cifras técnicas sin validación determinística.',
        'Falta de transparencia sobre cómo se procesan los datos de tu empresa.',
        'Soluciones de moda desconectadas de la operación diaria.',
      ],
      rightTitle: 'Estándar de IA en JIVOTECK',
      rightPoints: [
        'IA combinada con reglas determinísticas y validación auditable en cada resultado.',
        'Supervisión humana clara: el usuario confirma, corrige y mantiene el control total.',
        'Privacidad estricta enfocada en ahorrar horas reales de operación.',
      ],
    },
    marketing: {
      eyebrow: 'Enfoque de Marketing B2B',
      title: 'Posicionamiento comercial basado en contexto útil, nunca en interrupción.',
      leftTitle: 'Publicidad tradicional invasiva',
      leftPoints: [
        'Anuncios genéricos que interrumpen fuera del momento de evaluación.',
        'Presupuesto diluido en audiencias amplias sin intención técnica.',
        'Desgaste de imagen frente a ingenieros, compradores y directivos.',
      ],
      rightTitle: 'Estándar JIVOTECK',
      rightPoints: [
        'Presencia integrada exactamente donde el profesional investiga y compara opciones.',
        'Conexión directa con mantenimiento, ingeniería y compras industriales.',
        'Autoridad de marca respaldada por información técnica útil.',
      ],
    },
    product: {
      eyebrow: 'Ingeniería de Soluciones Propias',
      title: 'Software construido desde la realidad operativa para valor inmediato.',
      leftTitle: 'Software genérico desconectado',
      leftPoints: [
        'Sistemas rígidos que obligan a cambiar procesos que sí funcionan.',
        'Curvas de aprendizaje largas que frenan la adopción en planta y oficina.',
        'Información fragmentada que retrasa decisiones críticas.',
      ],
      rightTitle: 'Estándar JIVOTECK',
      rightPoints: [
        'Plataformas diseñadas alrededor del problema operativo concreto.',
        'Usabilidad clara e inclusiva para especialistas y no especialistas.',
        'Arquitectura moderna lista para escalar con tu organización.',
      ],
    },
  }[focusTab];

  return (
    <section
      id="soluciones"
      className="py-12 sm:py-16 bg-[#F8F6F1] text-[#16221F] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Executive Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
              Soluciones Corporativas
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-[#16221F] tracking-[-0.025em] leading-[1.15]">
              Resolvemos cuellos de botella con tecnología, IA aplicada y marketing B2B.
            </h2>
          </div>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16221F] hover:bg-[#FF6B35] text-white text-xs font-semibold tracking-wide transition-colors self-start lg:self-auto shrink-0 shadow-jivo-card"
          >
            <span>Evaluar una solución</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Compact 3-Column Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Card 1: Marketing B2B */}
          <div className="p-6 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#16221F] text-white flex items-center justify-center">
                  <Target className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
                </div>
                <span className="text-[10px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  01 · Marketing B2B
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#16221F] tracking-tight">
                Posicionamiento frente a quienes deciden
              </h3>

              <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                Publicidad contextual no invasiva dentro de entornos técnicos para
                conectar tu marca con ingeniería, mantenimiento y compras justo cuando
                buscan soluciones.
              </p>
            </div>

            <div className="pt-3 border-t border-[#EAE5DC] flex flex-wrap gap-1.5 text-[11px] font-medium text-[#16221F]/80">
              <span className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E5E0D5]">
                Demanda activa
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E5E0D5]">
                Sin spam
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E5E0D5]">
                Leads B2B
              </span>
            </div>
          </div>

          {/* Card 2: IA Aplicada y Software */}
          <div className="p-6 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#16221F] text-white flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-[#FF6B35]" aria-hidden="true" />
                </div>
                <span className="text-[10px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  02 · IA & Software
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#16221F] tracking-tight">
                Plataformas propias y automatización con IA
              </h3>

              <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                Motores de comparación técnica, asistentes multi-agente y herramientas
                digitales diseñadas para acelerar análisis y respaldar la operación diaria.
              </p>
            </div>

            <div className="pt-3 border-t border-[#EAE5DC] flex items-center justify-between text-xs font-medium">
              <span className="text-[#16221F]/60">Precisión y trazabilidad</span>
              <a
                href="#contacto"
                className="inline-flex items-center gap-1 text-[#FF6B35] hover:text-[#E85A24] font-semibold"
              >
                <span>Consultar</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Card 3: Tecnología Inclusiva */}
          <div className="p-6 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#2F5F50] text-white flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <span className="text-[10px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  03 · Accesibilidad
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#16221F] tracking-tight">
                Tecnología clara que tu equipo sí adopta
              </h3>

              <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                Interfaces intuitivas e inclusivas —incluso operables por voz— que
                eliminan barreras técnicas y garantizan adopción desde el primer día.
              </p>
            </div>

            <div className="pt-3 border-t border-[#EAE5DC] flex flex-wrap gap-1.5 text-[11px] font-medium text-[#16221F]/80">
              <span className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E5E0D5]">
                Adopción rápida
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E5E0D5]">
                Diseño inclusivo
              </span>
            </div>
          </div>
        </div>

        {/* Compact Executive Trust & Differentiation Matrix */}
        <div className="rounded-3xl bg-[#16221F] text-white p-6 sm:p-7 border border-white/10 shadow-pine-glass space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="space-y-1 max-w-2xl">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FF6B35] uppercase flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{thesisContent.eyebrow}</span>
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                {thesisContent.title}
              </h3>
            </div>

            <div
              className="inline-flex flex-wrap p-1 rounded-2xl sm:rounded-full bg-[#0F1715] border border-white/10 self-start gap-1"
              role="group"
              aria-label="Cambiar pilar de confianza"
            >
              <button
                type="button"
                onClick={() => setFocusTab('ai')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  focusTab === 'ai'
                    ? 'bg-[#FF6B35] text-white shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                IA Confiable
              </button>
              <button
                type="button"
                onClick={() => setFocusTab('marketing')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  focusTab === 'marketing'
                    ? 'bg-[#FF6B35] text-white shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Marketing B2B
              </button>
              <button
                type="button"
                onClick={() => setFocusTab('product')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  focusTab === 'product'
                    ? 'bg-[#FF6B35] text-white shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Ingeniería
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0F1715]/70 border border-white/10 space-y-2.5">
              <span className="text-xs font-semibold text-white/60 block">
                {thesisContent.leftTitle}
              </span>
              <ul className="space-y-2">
                {thesisContent.leftPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-white/65 leading-relaxed"
                  >
                    <span className="text-white/40 mt-0.5">—</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#1D2E2A] border border-[#FF6B35]/40 space-y-2.5">
              <span className="text-xs font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF6B35]" aria-hidden="true" />
                <span>{thesisContent.rightTitle}</span>
              </span>
              <ul className="space-y-2">
                {thesisContent.rightPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#F8F6F1] leading-relaxed"
                  >
                    <Check
                      className="w-3.5 h-3.5 text-[#FF6B35] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
