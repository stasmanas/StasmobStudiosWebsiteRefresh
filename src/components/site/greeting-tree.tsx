import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

interface GreetingTreeProps {
  onOpen: () => void;
}

/**
 * Seasonal invitation: a swaying Christmas tree with twinkling ornaments and
 * presents underneath. The whole scene opens the greeting film.
 */
export const GreetingTree = ({ onOpen }: GreetingTreeProps) => {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={t("greeting.open")}
      className="group inline-flex items-end gap-4 rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <svg
        viewBox="0 0 200 180"
        aria-hidden="true"
        className="h-[112px] w-auto shrink-0 overflow-visible sm:h-[134px]"
      >
        {/* Ground shadow */}
        <ellipse cx="100" cy="170" rx="66" ry="7" fill="#000" opacity="0.45" />

        <g className="tree-sway">
          {/* Trunk */}
          <rect x="94" y="120" width="12" height="26" rx="2" fill="#7a4a2a" />

          {/* Star */}
          <g className="tree-star">
            <path
              d="M100 0l5.2 10.6 11.7 1.7-8.5 8.2 2 11.6L100 26.6l-10.4 5.5 2-11.6-8.5-8.2 11.7-1.7z"
              fill="#FFC800"
              stroke="#FFC800"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>

          {/* Fir tiers */}
          <path d="M100 24 L58 96 H142 Z" fill="#2f5f49" />
          <path d="M100 50 L44 128 H156 Z" fill="#27503d" />
          <path d="M100 22 L58 94 H100 Z" fill="#3a6f56" opacity="0.55" />
          <path d="M100 48 L46 126 H100 Z" fill="#3a6f56" opacity="0.45" />

          {/* Twinkling ornaments */}
          <circle className="tree-ornament" cx="100" cy="40" r="4.5" fill="#FFC800" />
          <circle className="tree-ornament" cx="84" cy="58" r="4" fill="#d06b39" style={{ animationDelay: "0.5s" }} />
          <circle className="tree-ornament" cx="114" cy="64" r="4" fill="#f4efe6" style={{ animationDelay: "1.1s" }} />
          <circle className="tree-ornament" cx="100" cy="78" r="5" fill="#d06b39" style={{ animationDelay: "1.6s" }} />
          <circle className="tree-ornament" cx="72" cy="92" r="4" fill="#FFC800" style={{ animationDelay: "0.3s" }} />
          <circle className="tree-ornament" cx="128" cy="98" r="4.5" fill="#f4efe6" style={{ animationDelay: "0.9s" }} />
          <circle className="tree-ornament" cx="100" cy="106" r="4.5" fill="#FFC800" style={{ animationDelay: "1.9s" }} />
          <circle className="tree-ornament" cx="66" cy="118" r="4" fill="#f4efe6" style={{ animationDelay: "1.4s" }} />
          <circle className="tree-ornament" cx="134" cy="120" r="4.5" fill="#d06b39" style={{ animationDelay: "0.7s" }} />
        </g>

        {/* Presents underneath */}
        <g>
          {/* Copper box */}
          <g className="tree-gift">
            <rect x="44" y="142" width="38" height="28" rx="2" fill="#d06b39" />
            <rect x="41" y="136" width="44" height="8" rx="2" fill="#e2834f" />
            <rect x="61" y="136" width="4" height="34" fill="#FFC800" />
            <path d="M63 134c-6-7-13-4-9 2 2 3 6 2 9-2zm0 0c6-7 13-4 9 2-2 3-6 2-9-2z" fill="#FFC800" />
          </g>

          {/* Cream box */}
          <g className="tree-gift" style={{ animationDelay: "0.45s" }}>
            <rect x="92" y="138" width="46" height="34" rx="2" fill="#f4efe6" />
            <rect x="89" y="131" width="52" height="9" rx="2" fill="#fbf7ef" />
            <rect x="113" y="131" width="5" height="41" fill="#d06b39" />
            <path d="M115.5 129c-7-8-15-5-11 2 2 4 7 3 11-2zm0 0c7-8 15-5 11 2-2 4-7 3-11-2z" fill="#d06b39" />
          </g>

          {/* Yellow box */}
          <g className="tree-gift" style={{ animationDelay: "0.9s" }}>
            <rect x="146" y="150" width="28" height="22" rx="2" fill="#FFC800" />
            <rect x="144" y="145" width="32" height="7" rx="2" fill="#ffd633" />
            <rect x="159" y="145" width="3.5" height="27" fill="#171310" />
            <path d="M160.8 143.5c-5-5.5-10.5-3.5-7.5 1.5 1.5 2.6 4.8 2 7.5-1.5zm0 0c5-5.5 10.5-3.5 7.5 1.5-1.5 2.6-4.8 2-7.5-1.5z" fill="#171310" />
          </g>
        </g>
      </svg>

      <span className="flex flex-col gap-1.5 pb-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          {t("greeting.title")}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          {t("greeting.invite")}
          <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
};
