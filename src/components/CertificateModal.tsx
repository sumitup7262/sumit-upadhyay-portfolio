import {useEffect} from 'react';
import {X} from 'lucide-react';
import {type CertificateItem} from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({certificate, onClose}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate || !certificate.imageUrl) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/70 p-4 backdrop-blur-sm [-webkit-backdrop-filter:blur(6px)] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-5 text-[#141918] shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[12.5px] text-[#5c6a66]">
              {certificate.category} · {certificate.duration}
            </p>
            <h2
              id="certificate-modal-title"
              className="mt-1 font-medium italic text-[#141918]"
              style={{fontFamily: 'var(--font-display)', fontSize: '1.65rem'}}
            >
              {certificate.course} Certificate
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#4d5c57] transition-colors hover:bg-[#f1f4f3] hover:text-[#141918]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#e2e7e4] bg-[#f8faf9]">
          <img
            src={certificate.imageUrl}
            alt={certificate.imageAlt || `${certificate.course} certificate`}
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
