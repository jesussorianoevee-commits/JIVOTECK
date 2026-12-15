import React from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
  titleId?: string;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  open,
  onClose,
  titleId = 'privacy-modal-title',
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F1715]/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="bg-white rounded-3xl border border-[#E5E0D5] max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl text-[#16221F]">
        <div className="flex items-center justify-between border-b border-[#EAE5DC] pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#2F5F50]" aria-hidden="true" />
            <h3 id={titleId} className="text-base font-bold font-display text-[#16221F]">
              Aviso de Privacidad
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] p-2 rounded-full text-[#16221F]/60 hover:text-[#16221F] hover:bg-[#F8F6F1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] flex items-center justify-center"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 text-xs text-[#16221F]/80 font-sans leading-relaxed">
          <p>
            <strong className="text-[#16221F]">JIVOTECK</strong> (
            {siteConfig.contact.location}) es responsable del tratamiento de los datos de
            contacto que proporciones voluntariamente mediante comunicación por correo
            electrónico oficial.
          </p>
          <p>
            Los datos recabados serán utilizados exclusivamente para atender y dar
            seguimiento a tu solicitud de información, vinculación tecnológica, marketing
            B2B, prensa, alianzas o asuntos corporativos. No se cederán a terceros ni se
            emplearán con fines comerciales no solicitados.
          </p>
          <div className="p-3 rounded-2xl bg-[#F8F6F1] border border-[#EAE5DC] text-[11px] text-[#16221F]/75">
            <strong className="text-[#16221F]">Nota institucional:</strong> La
            formalización registral completa y datos fiscales específicos se proporcionan
            de manera individual en los instrumentos contractuales correspondientes. Para
            ejercer tus derechos ARCO o dudas de privacidad, escribe a{' '}
            <code>{siteConfig.contact.primaryEmail}</code>.
          </div>
        </div>

        <div className="pt-2 border-t border-[#EAE5DC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#16221F] hover:bg-[#FF6B35] text-white text-xs font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
