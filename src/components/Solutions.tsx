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
      eyebrow: 'Inteligencia Artificial Confiable y Responsable',
      title: 'Usamos IA para dar velocidad y claridad, con rigor técnico y control humano.',
      leftTitle: 'IA improvisada sin gobierno',
      leftPoints: [
        'Herramientas genéricas que alucinan cifras técnicas sin validación determinística.',
        'Falta de transparencia sobre cómo se procesan los datos de tu empresa.',
        'Soluciones de moda desconectadas de los procesos diarios del equipo.',
      ],
      rightTitle: 'Estándar de IA en JIVOTECK',
      rightPoints: [
        'Combinamos IA con reglas determinísticas y validación auditable en cada resultado.',
        'Supervisión humana clara: el usuario confirma, corrige y mantiene el control total.',
        'Privacidad estricta y diseño orientado a ahorrar horas reales de operación.',
      ],
    },
    marketing: {
      eyebrow: 'Enfoque de Marketing B2B',
      title: 'Posicionamiento comercial basado en contexto útil, nunca en interrupción.',
      leftTitle: 'Publicidad tradicional invasiva',
      leftPoints: [
        'Anuncios genéricos que interrumpen fuera del momento de evaluación.',
        'Presupuesto diluido en audiencias amplias sin intención técnica ni de compra.',
        'Desgaste de imagen frente a ingenieros, compradores y directivos.',
      ],
      rightTitle: 'Estándar JIVOTECK',
      rightPoints: [
        'Presencia integrada exactamente donde el profesional investiga y compara opciones.',
        'Conexión directa con tomadores de decisiones en mantenimiento, ingeniería y compras.',
        'Autoridad de marca respaldada por información técnica útil y respetuosa.',
      ],
    },
    product: {
      eyebrow: 'Ingeniería de Soluciones Propias',
      title: 'Software construido desde la realidad operativa para entregar valor inmediato.',
      leftTitle: 'Software genérico desconectado',
      leftPoints: [
        'Sistemas rígidos que obligan al equipo a cambiar procesos que sí funcionan.',
        'Curvas de aprendizaje largas que frenan la adopción en planta y oficina.',
        'Información fragmentada que retrasa decisiones críticas.',
      ],
      rightTitle: 'Estándar JIVOTECK',
      rightPoints: [
        'Plataformas diseñadas alrededor del problema operativo concreto.',
        'Usabilidad clara e inclusiva pensada para especialistas y no especialistas.',
        'Arquitectura moderna lista para crecer al ritmo de tu organización.',
      ],
    },
  }[focusTab];

  return (
    <section
      id="soluciones"
      className="py-20 sm:py-28 bg-[#F8F6F1] text-[#16221F] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Executive Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#C2410C] uppercase block">
              Soluciones Corporativas
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#16221F] tracking-[-0.025em] leading-[1.14]">
              Resolvemos cuellos de botella con tecnología, IA aplicada y marketing B2B.
            </h2>
            <p className="text-base sm:text-lg text-[#16221F]/75 leading-relaxed">
              No vendemos tecnología por tendencia: creamos plataformas digitales,
              sistemas asistidos por inteligencia artificial y canales de visibilidad
              comercial diseñados para generar impacto medible en tu operación.
            </p>
          </div>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#16221F] hover:bg-[#C2410C] text-white text-xs font-semibold tracking-wide transition-colors self-start lg:self-auto shrink-0 shadow-jivo-card"
          >
            <span>Evaluar una solución</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Executive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Wide Bento Card: Marketing B2B & Growth */}
          <div className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all duration-300 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#16221F] text-white flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  01 · Marketing B2B Contextual
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#16221F] tracking-tight">
                Lleva tu oferta frente a quienes toman decisiones reales
              </h3>

              <p className="text-sm sm:text-base text-[#16221F]/75 leading-relaxed">
                Estamos preparando publicidad contextual no invasiva dentro de ecosistemas
                técnicos para posicionar marcas, distribuidores y proveedores justo en el instante en
                que ingeniería, mantenimiento o compras buscan una alternativa confiable.
              </p>
            </div>

            {/* Outcome Funnel Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#EAE5DC]">
              <div className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5]">
                <span className="block text-[10px] font-mono text-[#C2410C] font-semibold uppercase">
                  Paso 01
                </span>
                <span className="block text-xs font-semibold text-[#16221F] mt-0.5">
                  Demanda técnica activa
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5]">
                <span className="block text-[10px] font-mono text-[#C2410C] font-semibold uppercase">
                  Paso 02
                </span>
                <span className="block text-xs font-semibold text-[#16221F] mt-0.5">
                  Presencia útil sin spam
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5]">
                <span className="block text-[10px] font-mono text-[#2F5F50] font-semibold uppercase">
                  Resultado
                </span>
                <span className="block text-xs font-semibold text-[#16221F] mt-0.5">
                  Vínculo comercial calificado
                </span>
              </div>
            </div>
          </div>

          {/* Right Stacked Bento Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 2: IA Aplicada y Plataformas */}
            <div className="p-7 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all duration-300 space-y-3.5 flex-1">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[#16221F] text-white flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  02 · IA Aplicada & Software
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-[#16221F] tracking-tight">
                Plataformas propias y automatización con IA
              </h3>

              <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                Desarrollamos herramientas digitales, motores de comparación técnica y
                asistentes inteligentes con IA que reducen tiempos de análisis, ordenan
                datos críticos y respaldan la operación diaria.
              </p>

              <div className="pt-2 flex items-center justify-between text-xs font-medium text-[#16221F]">
                <span className="text-[#16221F]/60">Precisión y trazabilidad</span>
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-1 text-[#C2410C] hover:text-[#9A3412] font-semibold"
                >
                  <span>Explorar solución</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Card 3: Tecnología Inclusiva */}
            <div className="p-7 rounded-3xl bg-white border border-[#E5E0D5] shadow-jivo-card hover:shadow-jivo-hover transition-all duration-300 space-y-3.5 flex-1">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[#2F5F50] text-white flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  03 · Adopción & Accesibilidad
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold text-[#16221F] tracking-tight">
                Tecnología clara que tu equipo sí adopta
              </h3>

              <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                Diseñamos experiencias intuitivas e inclusivas —incluso operables por
                voz— para eliminar barreras técnicas y garantizar que cualquier usuario
                obtenga resultados desde el primer día.
              </p>
            </div>
          </div>
        </div>

        {/* Executive Trust & Differentiation Matrix (Now Highlighting Trusted AI first) */}
        <div className="rounded-3xl bg-[#16221F] text-white p-7 sm:p-10 border border-white/10 shadow-pine-glass space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C2410C] uppercase flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{thesisContent.eyebrow}</span>
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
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
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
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
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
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
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  focusTab === 'product'
                    ? 'bg-[#FF6B35] text-white shadow-sm'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                Ingeniería
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#0F1715]/70 border border-white/10 space-y-4">
              <span className="text-xs font-semibold text-white/60 block">
                {thesisContent.leftTitle}
              </span>
              <ul className="space-y-3">
                {thesisContent.leftPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-white/65 leading-relaxed"
                  >
                    <span className="text-white/40 mt-0.5">—</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-[#1D2E2A] border border-[#FF6B35]/40 space-y-4">
              <span className="text-xs font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF6B35]" aria-hidden="true" />
                <span>{thesisContent.rightTitle}</span>
              </span>
              <ul className="space-y-3">
                {thesisContent.rightPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F6F1] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#FF6B35] shrink-0 mt-0.5"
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
