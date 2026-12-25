import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Maximize2, Minimize2, X } from "lucide-react";
import { ViewerAmbient } from "./viewer-ambient";
import { cn } from "@/lib/utils";

interface LiveFrameProps {
  open: boolean;
  src: string;
  /** Original site, opened by the "new tab" action. Falls back to the hosted copy. */
  externalHref?: string;
  title: string;
  /** "page" fills the frame; "video" keeps a 16:9 stage that fits the screen. */
  kind?: "page" | "video";
  /** Hosted video file; when present the film plays natively instead of the embed. */
  videoSrc?: string;
  /** Hide the external link (for films that only live on the site). */
  showExternal?: boolean;
  /** Starting stage shape for films whose metadata has not loaded yet. */
  aspect?: number;
  onClose: () => void;
}

/** Fullscreen frame that runs a hosted project page instead of a screenshot. */
export const LiveFrame = ({
  open,
  src,
  externalHref,
  title,
  kind = "page",
  videoSrc,
  showExternal = true,
  aspect,
  onClose,
}: LiveFrameProps) => {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  // Video only: blow the stage up to the whole viewport and back.
  const [expanded, setExpanded] = useState(false);
  // Video only: the stage follows the film's own aspect (16:9, 4:5 phone film, ...).
  const [ratio, setRatio] = useState(aspect ?? 16 / 9);

  // Ease the progress bar toward 92% while the page streams in, then complete it
  // when the iframe reports that every element has loaded.
  useEffect(() => {
    if (!open) {
      setReady(false);
      setProgress(0);
      setExpanded(false);
      setRatio(aspect ?? 16 / 9);
      return;
    }

    setReady(false);
    setProgress(0);
    setExpanded(false);
    setRatio(aspect ?? 16 / 9);
    const started = Date.now();
    const tick = window.setInterval(() => {
      const elapsed = (Date.now() - started) / 1000;
      setProgress((value) => Math.min(92, value + Math.max(0.5, 7 - elapsed * 0.4)));
    }, 240);
    const fallback = window.setTimeout(() => {
      setProgress(100);
      setReady(true);
    }, 12000);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(fallback);
    };
  }, [open, src, aspect]);

  const finishLoading = () => {
    setProgress(100);
    setReady(true);
  };

  // Start the film in the same commit as the click that opened the frame:
  // mobile Safari only lets playback begin while that tap is still fresh.
  useLayoutEffect(() => {
    if (!open || !videoSrc) return;
    videoRef.current?.play?.().catch(() => {});
  }, [open, videoSrc]);

  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Escape first steps out of the expanded film, then closes the frame.
      if (expanded) setExpanded(false);
      else onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, onClose, expanded]);

  if (!open) return null;

  const controls = (
    <div className="flex items-center gap-2">
      {kind === "video" && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-label={expanded ? t("viewer.exitFullscreen") : t("viewer.fullscreen")}
          aria-pressed={expanded}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
        >
          {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      )}
      {showExternal && (
        <a
          href={externalHref ?? src}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-[#FFC800] hover:text-[#FFC800]"
        >
          {kind === "video" ? t("viewer.openVideo") : t("viewer.openLive")}
          <ArrowUpRight className="h-3 w-3" />
        </a>
      )}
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
  );

  const header = (
    <>
      {!expanded && (
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">{title}</span>
      )}
      {controls}
    </>
  );

  const loading = !ready && (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-5">
      <img
        src="/stasmob-icon.svg"
        alt=""
        className="logo-breathe h-16 w-16 drop-shadow-[0_0_28px_rgba(255,200,0,0.35)] sm:h-20 sm:w-20"
      />
      <div className="w-48 sm:w-56">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-[#FFC800] transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/55">
          <span>{kind === "video" ? t("viewer.loadingVideo") : t("viewer.loading")}</span>
          <span className="tabular-nums">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );

  // Films sit in the same ambient stage as the live sites: a 16:9 frame that fits
  // the screen, the breathing mark while buffering, then the picture fades in.
  if (kind === "video") {
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="viewer-backdrop viewer-backdrop-in fixed inset-0 z-[110] flex flex-col bg-[#0d0b09]/80"
      >
        <ViewerAmbient />

        <div
          className={cn(
            "relative z-30 flex items-center gap-4 px-4 py-3 text-white sm:px-6",
            expanded
              ? "absolute inset-x-0 top-0 justify-end bg-[linear-gradient(to_left,rgba(0,0,0,0.8),rgba(0,0,0,0.25)_35%,transparent_60%)] pb-12"
              : "justify-between",
          )}
        >
          {header}
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-3 pb-3 sm:px-6 sm:pb-6">
          <div
            className={cn(
              "relative overflow-hidden bg-black shadow-[0_40px_110px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-colors duration-500",
              expanded ? "fixed inset-0 z-20 h-screen w-screen rounded-none ring-0 shadow-none" : "rounded-sm",
            )}
            style={
              expanded
                ? undefined
                : { aspectRatio: `${ratio}`, width: `min(100%, calc((100vh - 148px) * ${ratio}))` }
            }
          >
            {loading}

            {videoSrc ? (
              <video
                ref={videoRef}
                src={videoSrc}
                controls
                autoPlay
                playsInline
                preload="auto"
                onLoadedMetadata={(event) => {
                  const video = event.currentTarget;
                  if (video.videoWidth && video.videoHeight) setRatio(video.videoWidth / video.videoHeight);
                }}
                onCanPlay={finishLoading}
                onLoadedData={finishLoading}
                onError={finishLoading}
                className={cn(
                  "h-full w-full bg-black object-contain transition-opacity duration-700 ease-out",
                  ready ? "opacity-100" : "opacity-0",
                )}
              />
            ) : (
              <iframe
                src={src}
                title={title}
                onLoad={finishLoading}
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                className={cn(
                  "h-full w-full border-0 transition-opacity duration-700 ease-out",
                  ready ? "opacity-100" : "opacity-0",
                )}
              />
            )}
          </div>
        </div>
      </div>,
      document.body,
    );
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="viewer-backdrop viewer-backdrop-in fixed inset-0 z-[110] flex flex-col bg-[#0d0b09]/80"
    >
      <ViewerAmbient />

      <div className="relative z-10 flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
        {header}
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 items-stretch justify-center px-3 pb-3 sm:px-6 sm:pb-6">
        <div
          className={cn(
            "relative h-full w-full max-w-[1500px] overflow-hidden rounded-sm shadow-[0_40px_110px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/15 transition-colors duration-500",
            ready ? "bg-white" : "bg-black/[0.43]",
          )}
        >
          {loading}

          <iframe
            src={src}
            title={title}
            onLoad={finishLoading}
            className={cn(
              "h-full w-full border-0 transition-opacity duration-700 ease-out",
              ready ? "opacity-100" : "opacity-0",
            )}
            allow="autoplay; fullscreen"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
};
