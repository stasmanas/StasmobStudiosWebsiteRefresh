import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

interface GreetingTreeProps {
  onOpen: () => void;
}

/** Glowing baubles scattered across the fir tiers. */
const baubles = [
  { x: 105, y: 44, r: 2.6, fill: "#FFC800", delay: "0s" },
  { x: 94, y: 60, r: 2.1, fill: "#f4efe6", delay: "0.6s" },
  { x: 117, y: 65, r: 2.4, fill: "#d06b39", delay: "1.2s" },
  { x: 105, y: 78, r: 2.7, fill: "#FFC800", delay: "1.8s" },
  { x: 85, y: 94, r: 2.2, fill: "#f4efe6", delay: "0.3s" },
  { x: 127, y: 98, r: 2.5, fill: "#d06b39", delay: "0.9s" },
  { x: 105, y: 110, r: 2.4, fill: "#FFC800", delay: "1.5s" },
  { x: 77, y: 122, r: 2.6, fill: "#f4efe6", delay: "2.1s" },
  { x: 135, y: 126, r: 2.4, fill: "#FFC800", delay: "0.5s" },
  { x: 105, y: 140, r: 2.8, fill: "#f4efe6", delay: "1.1s" },
  { x: 88, y: 148, r: 2.1, fill: "#d06b39", delay: "1.7s" },
  { x: 124, y: 150, r: 2.4, fill: "#FFC800", delay: "2.4s" },
];

/** Pixel-like stars echoing the starfield of the greeting film. */
const stars = [
  { x: 24, y: 48, size: 2.4, fill: "#f4efe6", delay: "0s", o: 0.7 },
  { x: 186, y: 60, size: 2.2, fill: "#FFC800", delay: "1.2s", o: 0.8 },
  { x: 34, y: 120, size: 2.2, fill: "#d06b39", delay: "0.6s", o: 0.7 },
  { x: 176, y: 130, size: 2.4, fill: "#f4efe6", delay: "1.8s", o: 0.6 },
  { x: 15, y: 86, size: 2, fill: "#FFC800", delay: "2.2s", o: 0.55 },
  { x: 197, y: 100, size: 2.2, fill: "#f4efe6", delay: "0.9s", o: 0.7 },
  { x: 66, y: 20, size: 2.2, fill: "#f4efe6", delay: "1.5s", o: 0.6 },
  { x: 152, y: 26, size: 2.4, fill: "#FFC800", delay: "0.4s", o: 0.7 },
  { x: 190, y: 172, size: 2, fill: "#FFC800", delay: "2.6s", o: 0.5 },
  { x: 18, y: 162, size: 2, fill: "#f4efe6", delay: "1s", o: 0.5 },
];

/** Slow motes rising through the glow. */
const motes = [
  { x: 76, y: 132, r: 1.4, fill: "#FFC800", delay: "0s", drift: "7px" },
  { x: 130, y: 112, r: 1.2, fill: "#f4efe6", delay: "1.4s", drift: "-8px" },
  { x: 96, y: 96, r: 1.1, fill: "#d06b39", delay: "2.8s", drift: "5px" },
  { x: 118, y: 150, r: 1.3, fill: "#FFC800", delay: "4.1s", drift: "-6px" },
  { x: 68, y: 74, r: 1, fill: "#f4efe6", delay: "5.2s", drift: "6px" },
];

/**
 * Seasonal invitation: a luminous line-drawn fir that hangs like the straw
 * ornament in the greeting film, glowing baubles, rising motes, and wrapped
 * presents underneath. The whole scene opens the film.
 */
export const GreetingTree = ({ onOpen }: GreetingTreeProps) => {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={t("greeting.open")}
      className="group inline-flex items-end gap-5 rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <svg
        viewBox="0 0 210 190"
        aria-hidden="true"
        className="h-[120px] w-auto shrink-0 overflow-visible sm:h-[148px]"
      >
        <defs>
          <radialGradient id="gt-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFC800" stopOpacity="0.2" />
            <stop offset="42%" stopColor="#d06b39" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#d06b39" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gt-pine-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#33634f" />
            <stop offset="100%" stopColor="#1d4033" />
          </linearGradient>
          <linearGradient id="gt-pine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#28503f" />
            <stop offset="100%" stopColor="#17332a" />
          </linearGradient>
          <filter id="gt-soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="gt-star-glow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Warm halo behind the scene */}
        <ellipse className="tree-halo" cx="105" cy="102" rx="100" ry="86" fill="url(#gt-halo)" />

        {/* Pixel starfield */}
        <g>
          {stars.map((star) => (
            <rect
              key={`${star.x}-${star.y}`}
              className="tree-ornament"
              x={star.x}
              y={star.y}
              width={star.size}
              height={star.size}
              fill={star.fill}
              opacity={star.o}
              style={{ animationDelay: star.delay }}
            />
          ))}
        </g>

        {/* Rising motes */}
        <g>
          {motes.map((mote) => (
            <circle
              key={`${mote.x}-${mote.y}`}
              className="tree-drift"
              cx={mote.x}
              cy={mote.y}
              r={mote.r}
              fill={mote.fill}
              style={{ animationDelay: mote.delay, "--drift-x": mote.drift } as CSSProperties}
            />
          ))}
        </g>

        {/* Ground shadow and hairline */}
        <ellipse cx="105" cy="181" rx="66" ry="4.5" fill="#000" opacity="0.55" />
        <line x1="34" y1="182" x2="176" y2="182" stroke="#f4efe6" strokeOpacity="0.12" />

        <g className="tree-sway">
          {/* Thread the fir hangs from */}
          <line x1="105" y1="0" x2="105" y2="9" stroke="#e6c26b" strokeOpacity="0.55" strokeWidth="1" />

          {/* Trunk */}
          <rect x="101" y="150" width="8" height="24" rx="1" fill="#3d2a1c" />

          {/* Fir tiers */}
          <g filter="url(#gt-soft)">
            <path d="M105 30 L131 84 Q105 91 79 84 Z" fill="url(#gt-pine-top)" />
            <path d="M105 58 L145 116 Q105 124 65 116 Z" fill="url(#gt-pine)" />
            <path d="M105 86 L159 154 Q105 163 51 154 Z" fill="url(#gt-pine)" />
          </g>
          <g fill="none" stroke="#e6c26b" strokeOpacity="0.5" strokeWidth="1.1" strokeLinejoin="round">
            <path d="M105 30 L131 84 Q105 91 79 84 Z" />
            <path d="M105 58 L145 116 Q105 124 65 116 Z" />
            <path d="M105 86 L159 154 Q105 163 51 154 Z" />
          </g>

          {/* Glowing baubles */}
          <g filter="url(#gt-soft)">
            {baubles.map((dot) => (
              <circle
                key={`${dot.x}-${dot.y}`}
                className="tree-ornament"
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill={dot.fill}
                style={{ animationDelay: dot.delay }}
              />
            ))}
          </g>

          {/* Sparkle topper */}
          <g className="tree-star" filter="url(#gt-star-glow)">
            <path
              d="M105 7 Q106.6 15.4 113 18 Q106.6 20.6 105 29 Q103.4 20.6 97 18 Q103.4 15.4 105 7 Z"
              fill="#FFC800"
            />
            <circle cx="105" cy="18" r="1.5" fill="#fffbe8" opacity="0.9" />
          </g>
        </g>

        {/* Presents underneath */}
        <g className="tree-gift">
          <rect x="50" y="156" width="36" height="24" rx="1.5" fill="#9c4a27" />
          <rect x="47" y="150" width="42" height="8" rx="1.5" fill="#d06b39" />
          <rect x="66" y="150" width="3.4" height="30" fill="#FFC800" />
          <path
            d="M67.7 149c-4.5-5.2-9.6-3.2-6.8 1.4 1.5 2.4 4.4 1.6 6.8-1.4zm0 0c4.5-5.2 9.6-3.2 6.8 1.4-1.5 2.4-4.4 1.6-6.8-1.4z"
            fill="#FFC800"
          />
        </g>
        <g className="tree-gift" style={{ animationDelay: "0.5s" }}>
          <rect x="92" y="148" width="42" height="32" rx="1.5" fill="#ddd5c6" />
          <rect x="89" y="140" width="48" height="9" rx="1.5" fill="#efe9dc" />
          <rect x="110.3" y="140" width="4.2" height="40" fill="#d06b39" />
          <path
            d="M112.4 139c-5-5.8-10.8-3.6-7.6 1.6 1.7 2.7 5 1.8 7.6-1.6zm0 0c5-5.8 10.8-3.6 7.6 1.6-1.7 2.7-5 1.8-7.6-1.6z"
            fill="#d06b39"
          />
        </g>
        <g className="tree-gift" style={{ animationDelay: "1s" }}>
          <rect x="138" y="161" width="26" height="19" rx="1.5" fill="#d9a800" />
          <rect x="135" y="155" width="32" height="7" rx="1.5" fill="#FFC800" />
          <rect x="149" y="155" width="3" height="25" fill="#1c1613" />
          <path
            d="M150.5 154c-3.6-4.2-7.8-2.6-5.5 1.1 1.2 2 3.6 1.4 5.5-1.1zm0 0c3.6-4.2 7.8-2.6 5.5 1.1-1.2 2-3.6 1.4-5.5-1.1z"
            fill="#1c1613"
          />
        </g>
      </svg>

      <span className="flex flex-col gap-2 pb-2">
        <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
          <span className="h-1 w-1 bg-accent" aria-hidden="true" />
          {t("greeting.title")}
        </span>
        <span className="display text-[30px] text-foreground sm:text-[34px]">
          25<span className="mx-1.5 text-accent">·</span>
          <span className="italic">XII</span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          {t("greeting.invite")}
          <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
};
