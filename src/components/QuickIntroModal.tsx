import {useEffect, useState} from 'react';
import {ArrowUpRight, Check, Copy, X} from 'lucide-react';
import {STUDENT_PROFILE} from '../data/portfolioData';

interface QuickIntroModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuickIntroModal({open, onClose}: QuickIntroModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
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
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDENT_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 p-4 backdrop-blur-sm [-webkit-backdrop-filter:blur(6px)] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-intro-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative w-full max-w-xl overflow-hidden rounded-2xl bg-white p-7 text-[#141918] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close introduction"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#4d5c57] transition-colors duration-150 hover:bg-[#f1f4f3] hover:text-[#141918]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-[12.5px] font-medium text-[#5c6a66]">
          Student Profile · {STUDENT_PROFILE.semester}
        </div>

        <h2
          id="quick-intro-title"
          className="mt-2 font-medium italic tracking-[-0.015em] text-[#141918]"
          style={{fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)', lineHeight: 1.08}}
        >
          Hello, I&apos;m {STUDENT_PROFILE.name}
        </h2>

        <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3d4a46]">
          I am currently in my final year ({STUDENT_PROFILE.semester}) pursuing a{' '}
          <strong className="font-semibold text-[#141918]">
            {STUDENT_PROFILE.fullProgram}
          </strong>{' '}
          at{' '}
          <strong className="font-semibold text-[#141918]">
            {STUDENT_PROFILE.college}
          </strong>
          . I enjoy turning coursework fundamentals into clear, responsive web
          applications using React, JavaScript, Python, Java, and SQL.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#e5e9e7] py-5 sm:grid-cols-2">
          <div>
            <dt className="text-[12px] text-[#5c6a66]">Institution</dt>
            <dd className="mt-1 text-[14.5px] font-semibold text-[#141918]">
              {STUDENT_PROFILE.college}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#5c6a66]">Program &amp; Term</dt>
            <dd className="mt-1 text-[14.5px] font-semibold text-[#141918]">
              {STUDENT_PROFILE.program} · {STUDENT_PROFILE.semester}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#5c6a66]">Focus Areas</dt>
            <dd className="mt-1 text-[14.5px] font-medium text-[#141918]">
              Frontend Web, DSA, Databases
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-[#5c6a66]">Availability</dt>
            <dd className="mt-1 text-[14.5px] font-medium text-[#141918]">
              Internships &amp; Junior Roles
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#d6ddd9] px-4 py-2.5 text-[13.5px] font-medium text-[#141918] transition-colors duration-150 hover:bg-[#f4f7f5]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#256b4d]" aria-hidden="true" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{STUDENT_PROFILE.email}</span>
              </>
            )}
          </button>

          <a
            href="#projects"
            onClick={onClose}
            className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141918] px-6 py-2.5 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#26302d]"
          >
            <span>View Projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
