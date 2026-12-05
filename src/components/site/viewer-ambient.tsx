import { useEffect, useState } from "react";
import { SnowCanvas } from "./advent-snow";
import { inAdventSeason } from "@/lib/season";

/** Soft edge dissolve so the watermark reads as depth rather than a sticker. */
const imprintMask = {
  WebkitMaskImage: "radial-gradient(closest-side, #000 32%, transparent 92%)",
  maskImage: "radial-gradient(closest-side, #000 32%, transparent 92%)",
} as const;

interface ViewerAmbientProps {
  /** How long the logo layers drift after opening, in milliseconds. */
  driftMs?: number;
}

/**
 * Shared backdrop for the fullscreen viewers: brand glow, three drifting logo
 * imprints and (in season) falling snow. Sits behind the content layer.
 */
export const ViewerAmbient = ({ driftMs = 15000 }: ViewerAmbientProps) => {
  const [drift, setDrift] = useState(true);

  useEffect(() => {
    setDrift(true);
    const timer = window.setTimeout(() => setDrift(false), driftMs);
    return () => window.clearTimeout(timer);
  }, [driftMs]);

  return (
    <>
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
            className={`h-full w-full opacity-[0.12] blur-[3px] transition-transform duration-[900ms] ${drift ? "viewer-drift-a" : ""}`}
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
            className={`h-full w-full opacity-[0.10] blur-[12px] transition-transform duration-[900ms] ${drift ? "viewer-drift-b" : ""}`}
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
            className={`h-full w-full opacity-[0.10] transition-transform duration-[900ms] ${drift ? "viewer-drift-c" : ""}`}
          />
        </div>
      </div>

      {inAdventSeason() && (
        <div className="pointer-events-none absolute inset-0 z-[5]">
          <SnowCanvas density={26000} />
        </div>
      )}
    </>
  );
};
