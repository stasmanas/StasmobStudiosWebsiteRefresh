import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SnowCanvas } from "./advent-snow";
import { inAdventSeason } from "@/lib/season";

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

/** Soft edge dissolve so the watermark reads as depth rather than a sticker. */
const imprintMask = {
  WebkitMaskImage: "radial-gradient(closest-side, #000 32%, transparent 92%)",
  maskImage: "radial-gradient(closest-side, #000 32%, transparent 92%)",
} as const;

const MIN_ZOOM = 1;
const MAX_ZOOM = 5;
const DOUBLE_CLICK_ZOOM = 2.4;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

interface ZoomState {
  zoom: number;
  x: number;
  y: number;
}

const IDENTITY: ZoomState = { zoom: 1, x: 0, y: 0 };

/**
 * Fullscreen screenshot viewer: translucent dark backdrop with a layered brand
 * watermark, arrow navigation, and wheel / pinch / double-click zoom with pan.
 */
export const ImageViewer = ({ images, index, onClose, onIndexChange }: ImageViewerProps) => {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{ distance: number; zoom: number } | null>(null);
  const dragRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(null);

  const [view, setView] = useState<ZoomState>(IDENTITY);
  const [loaded, setLoaded] = useState(false);
  const [drift, setDrift] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;

  const stateRef = useRef({ index, images, onClose, onIndexChange });
  stateRef.current = { index, images, onClose, onIndexChange };

  const open = index !== null;

  /** Keep the scaled image from being dragged completely out of the stage. */
  const clampOffset = useCallback((next: ZoomState): ZoomState => {
    const image = imageRef.current;
    const stage = stageRef.current;
    if (!image || !stage) return next;
    const maxX = Math.max(0, (image.offsetWidth * next.zoom - stage.clientWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * next.zoom - stage.clientHeight) / 2);
    return {
      zoom: next.zoom,
      x: clamp(next.x, -maxX, maxX),
      y: clamp(next.y, -maxY, maxY),
    };
  }, []);

  /** Zoom around a point given in stage-relative coordinates. */
  const zoomAt = useCallback(
    (factor: number, pointX = 0, pointY = 0) => {
      setView((previous) => {
        const zoom = clamp(previous.zoom * factor, MIN_ZOOM, MAX_ZOOM);
        if (zoom === previous.zoom) return previous;
        if (zoom === MIN_ZOOM) return IDENTITY;
        const ratio = zoom / previous.zoom;
        return clampOffset({
          zoom,
          x: pointX - (pointX - previous.x) * ratio,
          y: pointY - (pointY - previous.y) * ratio,
        });
      });
    },
    [clampOffset],
  );

  const resetZoom = useCallback(() => setView(IDENTITY), []);

  // Reset zoom whenever the shown screenshot changes or the viewer closes.
  useEffect(() => {
    setView(IDENTITY);
    setLoaded(false);
    pointers.current.clear();
    pinchRef.current = null;
    dragRef.current = null;
  }, [index]);

  // A slow drift of the watermark layers on open, settling after fifteen seconds.
  useEffect(() => {
    if (!open) {
      setDrift(false);
      return;
    }
    setDrift(true);
    const timer = window.setTimeout(() => setDrift(false), 15000);
    return () => window.clearTimeout(timer);
  }, [open]);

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
      } else if (event.key === "+" || event.key === "=") {
        zoomAt(1.25);
      } else if (event.key === "-" || event.key === "_") {
        zoomAt(0.8);
      } else if (event.key === "0") {
        resetZoom();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, zoomAt, resetZoom]);

  // Wheel zoom has to be a non-passive listener so the page does not scroll.
  useEffect(() => {
    const stage = stageRef.current;
    if (!open || !stage) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = stage.getBoundingClientRect();
      const pointX = event.clientX - (rect.left + rect.width / 2);
      const pointY = event.clientY - (rect.top + rect.height / 2);
      zoomAt(Math.pow(1.0016, -event.deltaY), pointX, pointY);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [open, zoomAt]);

  const handleDoubleClick = (event: React.MouseEvent<HTMLImageElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    if (viewRef.current.zoom > MIN_ZOOM + 0.05) {
      resetZoom();
      return;
    }
    const rect = stage.getBoundingClientRect();
    zoomAt(
      DOUBLE_CLICK_ZOOM,
      event.clientX - (rect.left + rect.width / 2),
      event.clientY - (rect.top + rect.height / 2),
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLImageElement>) => {
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinchRef.current = {
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        zoom: viewRef.current.zoom,
      };
      dragRef.current = null;
      return;
    }

    if (viewRef.current.zoom > MIN_ZOOM) {
      dragRef.current = {
        x: event.clientX,
        y: event.clientY,
        originX: viewRef.current.x,
        originY: viewRef.current.y,
      };
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Older engines can throw when the pointer is already released.
      }
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLImageElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.current.size === 2 && pinchRef.current) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const ratio = distance / pinchRef.current.distance;
      const target = clamp(pinchRef.current.zoom * ratio, MIN_ZOOM, MAX_ZOOM);
      setView((previous) => {
        const zoom = clamp(target, MIN_ZOOM, MAX_ZOOM);
        if (zoom === MIN_ZOOM) return IDENTITY;
        return clampOffset({ zoom, x: previous.x, y: previous.y });
      });
      return;
    }

    const drag = dragRef.current;
    if (!drag) return;
    setView((previous) =>
      clampOffset({
        zoom: previous.zoom,
        x: drag.originX + (event.clientX - drag.x),
        y: drag.originY + (event.clientY - drag.y),
      }),
    );
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLImageElement>) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinchRef.current = null;
    if (pointers.current.size === 0) dragRef.current = null;
  };

  if (index === null) return null;

  const current = images[index];
  const total = images.length;
  const go = (delta: number) => onIndexChange((index + delta + total) % total);
  const zoomed = view.zoom > MIN_ZOOM + 0.01;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("viewer.label")}
      className="viewer-backdrop viewer-backdrop-in fixed inset-0 z-[100] flex flex-col bg-[#0d0b09]/75"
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
        <div
          className="absolute"
          style={{ left: "-14vmin", bottom: "-20vmin", width: "82vmin", height: "82vmin", transform: "rotate(-12deg)" }}
        >
          <img
            src="/stasmob-mark.svg"
            alt=""
            style={imprintMask}
            className={cn(
              "h-full w-full opacity-[0.12] blur-[3px] transition-transform duration-[900ms]",
              drift && "viewer-drift-a",
            )}
          />
        </div>
        <div
          className="absolute"
          style={{ right: "-10vmin", top: "-14vmin", width: "56vmin", height: "56vmin", transform: "rotate(9deg)" }}
        >
          <img
            src="/stasmob-mark.svg"
            alt=""
            style={imprintMask}
            className={cn(
              "h-full w-full opacity-[0.10] blur-[12px] transition-transform duration-[900ms]",
              drift && "viewer-drift-b",
            )}
          />
        </div>
        <div
          className="absolute"
          style={{ right: "6%", bottom: "8%", width: "26vmin", height: "26vmin", transform: "rotate(16deg)" }}
        >
          <img
            src="/stasmob-mark.svg"
            alt=""
            style={imprintMask}
            className={cn(
              "h-full w-full opacity-[0.10] transition-transform duration-[900ms]",
              drift && "viewer-drift-c",
            )}
          />
        </div>
      </div>

      {inAdventSeason() && (
        <div className="pointer-events-none absolute inset-0 z-[5]">
          <SnowCanvas density={26000} />
        </div>
      )}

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
        ref={stageRef}
        className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 pb-8 sm:px-16"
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
          ref={(element) => {
            imageRef.current = element;
            if (element?.complete) setLoaded(true);
          }}
          src={current.src}
          alt={current.alt}
          crossOrigin="anonymous"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          onDoubleClick={handleDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          draggable={false}
          style={{
            transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.zoom})`,
            transition: dragRef.current || pinchRef.current ? "none" : "transform 160ms ease-out",
            maxHeight: "calc(100dvh - 150px)",
          }}
          className={cn(
            "h-auto w-auto max-h-[calc(100vh-150px)] max-w-full touch-none select-none rounded-[3px] bg-white object-contain shadow-[0_40px_110px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/20",
            loaded ? "viewer-image-in opacity-100" : "opacity-0",
            zoomed ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in",
          )}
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

        {loaded && (
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#171310]/80 p-1 text-white shadow-lg ring-1 ring-white/10 backdrop-blur sm:bottom-5">
            <button
              type="button"
              onClick={() => zoomAt(0.8)}
              disabled={!zoomed}
              aria-label={t("viewer.zoomOut")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label={t("viewer.zoomReset")}
              className="min-w-[52px] rounded-full px-1 py-1 font-mono text-[10px] tracking-[0.08em] tabular-nums text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            >
              {Math.round(view.zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => zoomAt(1.25)}
              disabled={view.zoom >= MAX_ZOOM - 0.01}
              aria-label={t("viewer.zoomIn")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-35 disabled:hover:bg-transparent"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label={t("viewer.zoomReset")}
              title={t("viewer.zoomReset")}
              className="ml-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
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
