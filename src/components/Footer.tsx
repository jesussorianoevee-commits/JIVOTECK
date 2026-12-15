import React, { useState } from 'react';
import { Linkedin, Mail, Youtube } from 'lucide-react';
import { JivoteckLogo } from './JivoteckLogo';
import { siteConfig } from '../config/siteConfig';
import { PrivacyModal } from './PrivacyModal';

export const Footer: React.FC = () => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const footerLinks = [
    { name: 'Soluciones', href: '#soluciones' },
    { name: 'Proyectos', href: '#portafolio' },
    { name: 'Metodología', href: '#metodologia' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer className="bg-[#0F1715] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3">
            <a
              href="#inicio"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] rounded-lg"
              aria-label="JIVOTECK Inicio"
            >
              <JivoteckLogo size="md" variant="dark" />
            </a>

            <div className="space-y-0.5 text-xs text-white/60">
              <p className="text-white/85 font-medium">© 2026 JIVOTECK</p>
              <p>Corporativo de Innovación Tecnológica e IA Aplicada.</p>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-5 sm:gap-6 text-xs sm:text-sm text-white/75"
            aria-label="Navegación del pie"
          >
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#FF6B35] transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${siteConfig.contact.primaryEmail}`}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C2410C] flex items-center justify-center text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
              title="Contacto por Correo"
              aria-label="Escribir correo a JIVOTECK"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>

            {siteConfig.social.youtube && (
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C2410C] flex items-center justify-center text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                title="YouTube de Industrialpedia"
                aria-label="YouTube de Industrialpedia"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {siteConfig.social.linkedin && (
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C2410C] flex items-center justify-center text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
                title="LinkedIn corporativo de JIVOTECK"
                aria-label="LinkedIn corporativo de JIVOTECK"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/55">
          <p>{siteConfig.contact.location} · Todos los derechos reservados.</p>

          <button
            type="button"
            onClick={() => setPrivacyModalOpen(true)}
            className="hover:text-white underline transition-colors"
          >
            Aviso de Privacidad
          </button>
        </div>
      </div>

      <PrivacyModal
        open={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        titleId="footer-privacy-modal-title"
      />
    </footer>
  );
};
