import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import ResumePDF from '../assets/files/MAIQUEZ-RESUME-ATS.pdf';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[98] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-hairline-strong bg-surface shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-accent" />
                <span className="font-display text-sm font-semibold text-ink">
                  MAIQUEZ-RESUME-ATS.pdf
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={ResumePDF}
                  download="MAIQUEZ-RESUME-ATS.pdf"
                  className="hidden items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-85 md:inline-flex"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-lg border border-hairline p-1.5 text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink"
                  aria-label="Close resume modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Desktop Preview */}
            <div className="hidden flex-1 bg-canvas md:flex">
              <iframe
                src={ResumePDF}
                title="Seimon Elias Maiquez Resume"
                className="h-full w-full"
              />
            </div>

            {/* Mobile Fallback */}
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center md:hidden">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-hairline bg-elevated text-accent">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  Resume PDF Ready
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-secondary">
                  Inline PDF rendering is limited on mobile browsers. Open in a new tab or
                  download directly below.
                </p>
              </div>
              <div className="flex w-full max-w-xs flex-col gap-2.5">
                <a
                  href={ResumePDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 font-mono text-xs font-medium text-canvas transition-opacity hover:opacity-85"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Resume</span>
                </a>
                <a
                  href={ResumePDF}
                  download="MAIQUEZ-RESUME-ATS.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-hairline bg-elevated px-4 py-2.5 font-mono text-xs font-medium text-ink transition-colors hover:border-hairline-strong"
                >
                  <Download className="h-3.5 w-3.5 text-accent" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
