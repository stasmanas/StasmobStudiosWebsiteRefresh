import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { inAdventSeason } from "@/lib/season";

/**
 * Winter snow: a quiet, drifting snowfall for the Christmas period.
 * Used as a site-wide fixed layer and inside the fullscreen image viewer.
 * Disabled automatically outside Advent and for visitors who prefer reduced motion.
 */
const prefersReducedMotion = () => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

interface Flake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
  twinkle: number;
}

const makeFlake = (width: number, height: number, deep: boolean): Flake => {
  const radius = deep ? 0.55 + Math.random() * 0.6 : 0.9 + Math.random() * 1.1;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius,
    speed: deep ? 6 + Math.random() * 10 : 12 + Math.random() * 22,
    drift: 6 + Math.random() * 18,
    phase: Math.random() * Math.PI * 2,
    alpha: deep ? 0.12 + Math.random() * 0.16 : 0.24 + Math.random() * 0.28,
    twinkle: Math.random() * Math.PI * 2,
  };
};

interface SnowCanvasProps {
  className?: string;
  /** Larger values mean fewer flakes; ~22000 for the page, ~26000 for the viewer. */
  density?: number;
}

/** Canvas that fills its parent and drifts soft snow across it. */
export const SnowCanvas = ({ className, density = 22000 }: SnowCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const active = inAdventSeason();

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let last = performance.now();
    let raf = 0;

    // A single pre-rendered soft dot keeps the flakes dreamy without per-frame costs.
    const sprite = document.createElement("canvas");
    const spriteSize = 64;
    sprite.width = spriteSize;
    sprite.height = spriteSize;
    const spriteContext = sprite.getContext("2d");
    if (!spriteContext) return;
    const gradient = spriteContext.createRadialGradient(
      spriteSize / 2,
      spriteSize / 2,
      0,
      spriteSize / 2,
      spriteSize / 2,
      spriteSize / 2,
    );
    gradient.addColorStop(0, "rgba(255, 250, 232, 1)");
    gradient.addColorStop(0.35, "rgba(255, 250, 232, 0.7)");
    gradient.addColorStop(1, "rgba(255, 250, 232, 0)");
    spriteContext.fillStyle = gradient;
    spriteContext.fillRect(0, 0, spriteSize, spriteSize);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(140, Math.round((width * height) / density));
      flakes = [
        ...Array.from({ length: Math.round(count * 0.55) }, () => makeFlake(width, height, true)),
        ...Array.from({ length: Math.round(count * 0.45) }, () => makeFlake(width, height, false)),
      ];
    };

    const draw = (time: number) => {
      const delta = Math.min(48, time - last) / 1000;
      last = time;
      context.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speed * delta;
        flake.phase += delta * 0.6;
        flake.twinkle += delta * 1.1;
        flake.x += Math.sin(flake.phase) * flake.drift * delta;

        if (flake.y - flake.radius > height) {
          flake.y = -flake.radius * 4;
          flake.x = Math.random() * width;
        }
        if (flake.x < -10) flake.x = width + 10;
        if (flake.x > width + 10) flake.x = -10;

        const alpha = flake.alpha * (0.72 + 0.28 * Math.sin(flake.twinkle));
        context.globalAlpha = Math.max(0, alpha);
        const size = flake.radius * 6;
        context.drawImage(sprite, flake.x - size / 2, flake.y - size / 2, size, size);
      }

      context.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    start();

    const supportsObserver = typeof ResizeObserver !== "undefined";
    const observer = supportsObserver ? new ResizeObserver(() => resize()) : null;
    observer?.observe(canvas);
    if (!observer) window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      observer?.disconnect();
      if (!observer) window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active, density]);

  if (!active || prefersReducedMotion()) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("h-full w-full", className)} />;
};

/** Site-wide Advent snow, fixed above the page but below the header. */
export const AdventSnow = () =>
  inAdventSeason() ? (
    <div className="pointer-events-none fixed inset-0 z-40">
      <SnowCanvas />
    </div>
  ) : null;
