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
/** Soft edge dissolve so the watermark reads as depth rather than a sticker. */
const imprintMask = {
  WebkitMaskImage: "radial-gradient(closest-side, #000 32%, transparent 92%)",
  maskImage: "radial-gradient(closest-side, #000 32%, transparent 92%)",
} as const;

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
      className="fixed inset-0 z-[100] flex flex-col bg-[#0d0b09]/75 backdrop-blur-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 85% at 50% 8%, rgba(255,200,0,0.16) 0%, rgba(255,200,0,0.05) 42%, rgba(13,11,9,0) 74%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/stasmob-mark.svg"
          alt=""
          style={{ ...imprintMask, left: "-14vmin", bottom: "-20vmin", width: "82vmin", height: "82vmin", transform: "rotate(-12deg)" }}
          className="absolute opacity-[0.12] blur-[3px]"
        />
        <img
          src="/stasmob-mark.svg"
          alt=""
          style={{ ...imprintMask, right: "-10vmin", top: "-14vmin", width: "56vmin", height: "56vmin", transform: "rotate(9deg)" }}
          className="absolute opacity-[0.10] blur-[12px]"
        />
        <img
          src="/stasmob-mark.svg"
          alt=""
          style={{ ...imprintMask, right: "6%", bottom: "8%", width: "26vmin", height: "26vmin", transform: "rotate(16deg)" }}
          className="absolute opacity-[0.10]"
        />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 text-white sm:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
          StasMobStudios
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
            {index + 1} / {total}
          </span>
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
            className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFC800] text-[#171310] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] transition-colors hover:bg-[#FFC800]/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC800]/70 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          crossOrigin="anonymous"
          className="h-auto w-auto max-h-[calc(100dvh-150px)] max-w-full rounded-[3px] bg-white object-contain shadow-[0_40px_110px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/20"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("viewer.next")}
            className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFC800] text-[#171310] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] transition-colors hover:bg-[#FFC800]/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC800]/70 sm:right-6"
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
