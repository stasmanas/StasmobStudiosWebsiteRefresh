import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ViewerImage {
  src: string;
  alt: string;
}

interface ImageViewerProps {
  images: ViewerImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

/**
 * Fullscreen screenshot viewer. The backdrop is the brand yellow with a soft
 * blend of the current screenshot underneath, so the image sits inside the mark
 * colour instead of on black.
 */
export const ImageViewer = ({ images, index, onClose, onIndexChange }: ImageViewerProps) => {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const stateRef = useRef({ index, images, onClose, onIndexChange });
  stateRef.current = { index, images, onClose, onIndexChange };

  const open = index !== null;

  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      const state = stateRef.current;
      const total = state.images.length;
      if (event.key === "Escape") {
        state.onClose();
      } else if (event.key === "ArrowRight" && total > 1) {
        state.onIndexChange(((state.index ?? 0) + 1) % total);
      } else if (event.key === "ArrowLeft" && total > 1) {
        state.onIndexChange(((state.index ?? 0) - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open]);

  if (index === null) return null;

  const current = images[index];
  const total = images.length;
  const go = (delta: number) => onIndexChange((index + delta + total) % total);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("viewer.label")}
      className="fixed inset-0 z-[100] flex flex-col bg-[#FFC800]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 100% at 50% 0%, #FFDE72 0%, #FFC800 44%, #E0A400 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-110 bg-cover bg-center opacity-25 mix-blend-multiply blur-3xl"
        style={{ backgroundImage: `url(${current.src})` }}
      />

      <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 text-[#171310] sm:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#171310]/80">
          StasMobStudios
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171310]/80">
            {index + 1} / {total}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("viewer.close")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171310]/10 text-[#171310] transition-colors hover:bg-[#171310]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171310]/60"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-16"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t("viewer.previous")}
            className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#171310] text-[#FFC800] shadow-lg transition-colors hover:bg-[#171310]/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171310]/50 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          crossOrigin="anonymous"
          className="h-auto w-auto max-h-[calc(100dvh-150px)] max-w-full rounded-[3px] bg-white object-contain shadow-[0_32px_90px_-24px_rgba(23,19,16,0.55)] ring-1 ring-[#171310]/15"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("viewer.next")}
            className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#171310] text-[#FFC800] shadow-lg transition-colors hover:bg-[#171310]/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171310]/50 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>,
    document.body,
  );
};

interface ScreenshotButtonProps {
  src: string;
  alt: string;
  onOpen: () => void;
  className?: string;
  imageClassName?: string;
  loading?: "lazy" | "eager";
  children?: React.ReactNode;
}

/** Wraps a screenshot so it can be opened in the fullscreen viewer. */
export const ScreenshotButton = ({
  src,
  alt,
  onOpen,
  className,
  imageClassName,
  loading = "lazy",
  children,
}: ScreenshotButtonProps) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={alt}
    className={cn("group relative block w-full cursor-zoom-in text-left", className)}
  >
    <img
      src={src}
      alt={alt}
      loading={loading}
      crossOrigin="anonymous"
      className={cn("w-full", imageClassName)}
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#171310]/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      <Maximize2 className="h-3.5 w-3.5" />
    </span>
    {children}
  </button>
);
