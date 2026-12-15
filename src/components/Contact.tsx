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
    'Prensa y relaciones institucionales',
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
      className="py-20 sm:py-28 bg-[#16221F] text-white border-t border-white/10 relative overflow-hidden"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-[#FF6B35]/10 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold tracking-[0.18em] text-[#FF6B35] uppercase block">
            Contacto Corporativo
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-white tracking-[-0.025em] leading-[1.14]">
            Cuéntanos tu reto y diseñemos la solución adecuada.
          </h2>

          <p className="text-base sm:text-lg text-white/75 leading-relaxed">
            Atención directa con el equipo de JIVOTECK para evaluar proyectos de software
            e IA aplicada, posicionamiento B2B en nuestras plataformas o alianzas
            estratégicas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Executive Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#1D2E2A] border border-white/15 space-y-5 shadow-pine-glass">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/70 block">
                Correo Corporativo
              </span>

              <div className="flex items-center justify-between gap-2 p-3 bg-[#0F1715] rounded-2xl border border-white/10">
                <span className="font-mono text-xs sm:text-sm font-medium text-white truncate select-all pl-2">
                  {siteConfig.contact.primaryEmail}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[38px] px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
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
                className="w-full py-3.5 px-6 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold tracking-wide rounded-full transition-colors flex items-center justify-center gap-2 shadow-orange-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Abrir cliente de correo</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="p-6 rounded-3xl bg-[#1D2E2A] border border-white/15 space-y-1.5">
                <div className="text-xs font-medium text-white/70 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B35]" aria-hidden="true" />
                  <span>Sede Corporativa</span>
                </div>
                <div className="text-base font-semibold text-white font-display">
                  {siteConfig.contact.location}
                </div>
                <p className="text-xs text-white/65 leading-relaxed">
                  Operación y desarrollo de soluciones digitales para empresas en México y
                  Latinoamérica.
                </p>
              </div>

              {siteConfig.social.linkedin && (
                <div className="p-6 rounded-3xl bg-[#1D2E2A] border border-white/15 space-y-3">
                  <div className="text-xs font-medium text-white/70 flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-[#FF6B35]" aria-hidden="true" />
                    <span>Redes Profesionales</span>
                  </div>
                  <div className="text-base font-semibold text-white font-display">
                    LinkedIn Oficial y Dirección
                  </div>
                  <div className="flex flex-col gap-2 pt-1">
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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-[#FF6B35] transition-colors"
                    >
                      <span>{siteConfig.leadership.technical.name} · Tecnología</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.leadership.marketing.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-[#FF6B35] transition-colors"
                    >
                      <span>{siteConfig.leadership.marketing.name} · Marketing</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Brief Composer */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#1D2E2A] border border-white/15 space-y-6 shadow-pine-glass">
              <div>
                <h3 className="text-xl font-semibold font-display text-white">
                  Solicita un diagnóstico o vinculación
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Elige el área de interés y agrega un contexto breve para abrir tu correo
                  prellenado o copiar el mensaje estructurado.
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-white/85">
                  ¿En qué podemos ayudarte?
                </span>
                <div className="flex flex-wrap gap-2">
                  {contactCategories.map((cat) => {
                    const active = selectedSubject === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedSubject(cat)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all ${
                          active
                            ? 'bg-[#C2410C] border-[#C2410C] text-white'
                            : 'bg-[#0F1715] border-white/15 text-white/75 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-white/85"
                  >
                    Empresa u organización (opcional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Nombre de tu empresa"
                    className="w-full min-h-[44px] px-4 py-2.5 text-xs sm:text-sm bg-[#0F1715] border border-white/15 rounded-2xl text-white placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-medium text-white/85"
                  >
                    Contexto del reto u objetivo (opcional)
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={3}
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Cuéntanos qué proceso deseas agilizar, qué tecnología buscas o cómo quieres posicionar tu marca..."
                    className="w-full px-4 py-3 text-xs sm:text-sm bg-[#0F1715] border border-white/15 rounded-2xl text-white placeholder:text-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] resize-none"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0F1715] border border-white/10 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-white/65 text-[11px]">
                  <span>Destinatario</span>
                  <span className="font-mono text-white">
                    {siteConfig.contact.primaryEmail}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-white/65 text-[11px]">
                  <span>Asunto</span>
                  <span className="font-mono text-[#FF6B35] truncate">
                    [JIVOTECK] {selectedSubject}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={mailtoHref}
                  className="flex-1 py-3.5 px-6 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold tracking-wide rounded-full transition-colors flex items-center justify-center gap-2 shadow-orange-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Enviar correo prellenado</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="py-3.5 px-5 bg-[#0F1715]/80 hover:bg-[#0F1715] border border-white/15 text-white text-xs font-semibold tracking-wide rounded-full transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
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
                Al contactarnos confirmas que has leído el{' '}
                <button
                  type="button"
                  onClick={() => setPrivacyModalOpen(true)}
                  className="underline text-[#FF6B35] hover:text-white font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] rounded p-0.5"
                >
                  Aviso de Privacidad
                </button>{' '}
                de JIVOTECK.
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
