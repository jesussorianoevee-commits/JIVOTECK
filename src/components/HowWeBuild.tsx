import React from 'react';
import { ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';

export const HowWeBuild: React.FC = () => {
  const stages = [
    {
      step: '01',
      tag: 'Diagnóstico',
      title: 'Entendemos el problema real',
      desc: 'Analizamos la operación, los datos dispersos y los objetivos comerciales antes de escribir una sola línea de código.',
    },
    {
      step: '02',
      tag: 'Ingeniería & IA',
      title: 'Arquitectura confiable y verificable',
      desc: 'Combinamos desarrollo de software propio e inteligencia artificial controlada por reglas claras para garantizar precisión.',
    },
    {
      step: '03',
      tag: 'Adopción Humana',
      title: 'Diseño claro, ético e inclusivo',
      desc: 'Validamos que cada interfaz sea intuitiva para técnicos, compradores y directivos, cuidando siempre la privacidad de los datos.',
    },
    {
      step: '04',
      tag: 'Crecimiento B2B',
      title: 'Despliegue y posicionamiento comercial',
      desc: 'Acompañamos la puesta en marcha y conectamos la solución con el mercado a través de marketing contextual no invasivo.',
    },
  ];

  return (
    <section
      id="metodologia"
      className="py-20 sm:py-28 bg-white text-[#16221F] border-t border-[#EAE5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
            Metodología Corporativa
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#16221F] tracking-[-0.025em] leading-[1.14]">
            Cómo convertimos tu reto en una solución confiable.
          </h2>
          <p className="text-base sm:text-lg text-[#16221F]/75 leading-relaxed">
            Unimos rigor técnico, gobierno responsable de inteligencia artificial y
            estrategia comercial para entregar herramientas que generan confianza desde el
            primer uso.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-[#D8D2C6]">
          {stages.map((item) => (
            <div key={item.step} className="space-y-4 pt-2 group">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-semibold text-[#16221F]/20 group-hover:text-[#FF6B35] transition-colors">
                  {item.step}
                </span>
                <span className="text-[11px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[#16221F] tracking-tight">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#16221F]/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Corporate AI & Reliability Assurance Bar */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#F8F6F1] border border-[#E5E0D5] grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex items-start gap-3">
            <Cpu className="w-5 h-5 text-[#FF6B35] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold text-[#16221F]">
                IA con respaldo técnico
              </span>
              <span className="block text-xs text-[#16221F]/70 mt-0.5 leading-relaxed">
                Aplicamos modelos de IA junto con validaciones determinísticas y revisión humana.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2F5F50] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold text-[#16221F]">
                Confidencialidad y privacidad
              </span>
              <span className="block text-xs text-[#16221F]/70 mt-0.5 leading-relaxed">
                Respetamos los datos de cada usuario y organización sin usos comerciales indebidos.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2F5F50] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="block text-xs font-semibold text-[#16221F]">
                Orientados a resultados reales
              </span>
              <span className="block text-xs text-[#16221F]/70 mt-0.5 leading-relaxed">
                Cada desarrollo existe para ahorrar tiempo, aclarar decisiones y abrir mercado.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
