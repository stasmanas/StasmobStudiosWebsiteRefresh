import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, X } from "lucide-react";

interface LiveFrameProps {
  open: boolean;
  src: string;
  title: string;
  onClose: () => void;
}

/** Fullscreen frame that runs a hosted project page instead of a screenshot. */
export const LiveFrame = ({ open, src, title, onClose }: LiveFrameProps) => {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="viewer-backdrop viewer-backdrop-in fixed inset-0 z-[110] flex flex-col bg-[#0d0b09]/80"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">{title}</span>
        <div className="flex items-center gap-2">
          <a
            href={src}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-[#FFC800] hover:text-[#FFC800]"
          >
            {t("viewer.openLive")}
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("viewer.close")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-stretch justify-center px-3 pb-3 sm:px-6 sm:pb-6">
        <div className="h-full w-full max-w-[1500px] overflow-hidden rounded-sm bg-white shadow-[0_40px_110px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/15">
          <iframe
            src={src}
            title={title}
            className="h-full w-full border-0"
            allow="autoplay; fullscreen"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
};
