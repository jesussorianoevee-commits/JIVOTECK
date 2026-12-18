import React from 'react';
import { ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';

export const HowWeBuild: React.FC = () => {
  const stages = [
    {
      step: '01',
      tag: 'Diagnóstico',
      title: 'Entendemos el problema real',
      desc: 'Analizamos la operación, los datos y los objetivos comerciales antes de diseñar cualquier solución.',
    },
    {
      step: '02',
      tag: 'Ingeniería & IA',
      title: 'Arquitectura verificable',
      desc: 'Software propio e inteligencia artificial controlada por reglas claras para asegurar precisión.',
    },
    {
      step: '03',
      tag: 'Adopción Humana',
      title: 'Diseño claro e inclusivo',
      desc: 'Interfaces intuitivas para técnicos, compradores y directivos, con estricta privacidad de datos.',
    },
    {
      step: '04',
      tag: 'Crecimiento B2B',
      title: 'Despliegue y mercado',
      desc: 'Puesta en marcha y visibilidad comercial a través de marketing contextual no invasivo.',
    },
  ];

  return (
    <section
      id="metodologia"
      className="py-12 sm:py-16 bg-white text-[#16221F] border-t border-[#EAE5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
              Metodología Corporativa
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-[#16221F] tracking-[-0.025em] leading-[1.15]">
              Cómo convertimos tu reto en una solución confiable.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#16221F]/70 max-w-md leading-relaxed">
            Rigor técnico, gobierno responsable de IA y enfoque comercial para resultados
            verificables.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-5 border-t border-[#D8D2C6]">
          {stages.map((item) => (
            <div key={item.step} className="space-y-2 group">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-semibold text-[#16221F]/25 group-hover:text-[#FF6B35] transition-colors">
                  {item.step}
                </span>
                <span className="text-[10px] font-mono text-[#2F5F50] font-semibold uppercase tracking-wider">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-display text-base font-semibold text-[#16221F] tracking-tight">
                {item.title}
              </h3>

              <p className="text-xs text-[#16221F]/75 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Compact Assurance Strip */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F6F1] border border-[#E5E0D5] grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-[#FF6B35] shrink-0" aria-hidden="true" />
            <span className="text-xs text-[#16221F]">
              <strong>IA con respaldo técnico:</strong> validación determinística y control humano.
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#2F5F50] shrink-0" aria-hidden="true" />
            <span className="text-xs text-[#16221F]">
              <strong>Privacidad estricta:</strong> resguardo total de datos corporativos.
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#2F5F50] shrink-0" aria-hidden="true" />
            <span className="text-xs text-[#16221F]">
              <strong>Resultados reales:</strong> menos fricción operativa y mayor claridad.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
