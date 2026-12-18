import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  MapPin,
  Send,
  Linkedin,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PrivacyModal } from './PrivacyModal';

export const Contact: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>(
    'Solución tecnológica / IA aplicada'
  );
  const [companyName, setCompanyName] = useState<string>('');
  const [projectBrief, setProjectBrief] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState<boolean>(false);

  const contactCategories = [
    'Solución tecnológica / IA aplicada',
    'Marketing B2B / Posicionamiento',
    'Industrialpedia',
    'Oficina por Voz / Accesibilidad',
    'Alianzas corporativas',
    'Prensa e institucional',
  ];

  const buildMessageBody = () => {
    const lines = [
      `Hola equipo JIVOTECK,`,
      ``,
      `Motivo: ${selectedSubject}`,
      companyName.trim() ? `Organización: ${companyName.trim()}` : null,
      projectBrief.trim()
        ? `Contexto:\n${projectBrief.trim()}`
        : `Contexto: Me gustaría conversar sobre cómo JIVOTECK puede ayudarnos a resolver nuestra necesidad.`,
      ``,
      `Saludos.`,
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.primaryEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyBrief = () => {
    const fullText = `Para: ${siteConfig.contact.primaryEmail}\nAsunto: [JIVOTECK] ${selectedSubject}\n\n${buildMessageBody()}`;
    navigator.clipboard.writeText(fullText);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  const mailtoHref = `mailto:${siteConfig.contact.primaryEmail}?subject=${encodeURIComponent(
    `[JIVOTECK] ${selectedSubject}`
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  return (
    <section
      id="contacto"
      className="py-12 sm:py-16 bg-[#16221F] text-white border-t border-white/10 relative overflow-hidden"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[260px] rounded-full bg-[#FF6B35]/10 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
              Contacto Corporativo
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-white tracking-[-0.025em] leading-[1.15]">
              Cuéntanos tu reto y diseñemos la solución adecuada.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-white/75 max-w-md leading-relaxed">
            Atención directa para proyectos de software e IA aplicada, posicionamiento B2B
            o alianzas estratégicas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Unified Executive Channels Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-3xl bg-[#1D2E2A] border border-white/15 space-y-4 shadow-pine-glass">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/70 block">
                Correo Corporativo
              </span>

              <div className="flex items-center justify-between gap-2 p-2.5 bg-[#0F1715] rounded-2xl border border-white/10">
                <span className="font-mono text-xs sm:text-sm font-medium text-white truncate select-all pl-2">
                  {siteConfig.contact.primaryEmail}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[36px] px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                  aria-label="Copiar correo corporativo al portapapeles"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3D7A67]" aria-hidden="true" />
                      <span className="text-[#F8F6F1]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-white/70" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={mailtoHref}
                className="w-full py-3 px-5 bg-[#FF6B35] hover:bg-[#E85A24] text-white text-xs font-semibold tracking-wide rounded-full transition-colors flex items-center justify-center gap-2 shadow-orange-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Abrir cliente de correo</span>
              </a>

              {/* Compact Sede + LinkedIn directory inside the same panel */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/65 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B35]" aria-hidden="true" />
                    <span>Sede</span>
                  </span>
                  <span className="font-semibold text-white">
                    {siteConfig.contact.location}
                  </span>
                </div>

                {siteConfig.social.linkedin && (
                  <div className="pt-2 border-t border-white/10 space-y-2">
                    <span className="text-[11px] font-medium text-white/65 flex items-center gap-1.5">
                      <Linkedin className="w-3.5 h-3.5 text-[#FF6B35]" aria-hidden="true" />
                      <span>LinkedIn Oficial y Dirección</span>
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <a
                        href={siteConfig.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B35] hover:text-white transition-colors"
                      >
                        <span>JIVOTECK Corporativo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={siteConfig.leadership.technical.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-[#FF6B35] transition-colors"
                      >
                        <span>{siteConfig.leadership.technical.name} · Tecnología</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={siteConfig.leadership.marketing.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-[#FF6B35] transition-colors"
                      >
                        <span>{siteConfig.leadership.marketing.name} · Marketing</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Compact Brief Composer */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-6 rounded-3xl bg-[#1D2E2A] border border-white/15 space-y-4 shadow-pine-glass">
              <div>
                <h3 className="text-lg font-semibold font-display text-white">
                  Solicita un diagnóstico o vinculación
                </h3>
                <p className="text-xs text-white/70 mt-0.5">
                  Elige el área de interés para abrir tu correo prellenado o copiar el
                  mensaje estructurado.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {contactCategories.map((cat) => {
                  const active = selectedSubject === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedSubject(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        active
                          ? 'bg-[#FF6B35] border-[#FF6B35] text-white'
                          : 'bg-[#0F1715] border-white/15 text-white/75 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-company"
                    className="block text-[11px] font-medium text-white/80"
                  >
                    Empresa (opcional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Nombre de tu empresa"
                    className="w-full min-h-[40px] px-3.5 py-2 text-xs bg-[#0F1715] border border-white/15 rounded-xl text-white placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-brief"
                    className="block text-[11px] font-medium text-white/80"
                  >
                    Contexto breve (opcional)
                  </label>
                  <input
                    id="contact-brief"
                    type="text"
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Reto técnico, IA o marketing B2B..."
                    className="w-full min-h-[40px] px-3.5 py-2 text-xs bg-[#0F1715] border border-white/15 rounded-xl text-white placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href={mailtoHref}
                  className="flex-1 py-3 px-5 bg-[#FF6B35] hover:bg-[#E85A24] text-white text-xs font-semibold tracking-wide rounded-full transition-colors flex items-center justify-center gap-2 shadow-orange-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Enviar correo prellenado</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="py-3 px-4 bg-[#0F1715]/80 hover:bg-[#0F1715] border border-white/15 text-white text-xs font-semibold tracking-wide rounded-full transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3D7A67]" aria-hidden="true" />
                      <span className="text-[#F8F6F1]">Brief copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar brief</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-white/60 text-center leading-relaxed">
                Asunto: <span className="font-mono text-white/85">[JIVOTECK] {selectedSubject}</span> ·{' '}
                <button
                  type="button"
                  onClick={() => setPrivacyModalOpen(true)}
                  className="underline text-[#FF6B35] hover:text-white font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] rounded p-0.5"
                >
                  Aviso de Privacidad
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <PrivacyModal
        open={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        titleId="contact-privacy-modal-title"
      />
    </section>
  );
};
