const CALENDLY_URL = "https://calendly.com/stasmanas";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
      closePopupWidget?: () => void;
    };
  }
}

/**
 * The widget locks body scrolling while open, which can leave the page at a
 * different scroll offset once the overlay is dismissed. Remember where the
 * visitor was and put them back when the overlay disappears.
 */
const keepScrollPosition = () => {
  if (typeof window === "undefined") return;

  const scrollY = window.scrollY;
  let finished = false;

  const restore = () => {
    if (finished) return;
    finished = true;
    observer.disconnect();
    window.clearTimeout(safety);
    if (Math.abs(window.scrollY - scrollY) > 1) {
      try {
        window.scrollTo({ top: scrollY, behavior: "instant" as ScrollBehavior });
      } catch {
        window.scrollTo(0, scrollY);
      }
    }
  };

  const observer = new MutationObserver(() => {
    if (!document.querySelector(".calendly-overlay")) restore();
  });

  // The overlay is appended to <body>, so direct-child mutations are enough.
  observer.observe(document.body, { childList: true });
  const safety = window.setTimeout(restore, 15 * 60 * 1000);
};

/**
 * Opens the Calendly scheduling popup. Falls back to a new tab when the external
 * widget script has not loaded yet (or is blocked).
 */
export const openCalendlyPopup = () => {
  if (typeof window !== "undefined" && window.Calendly) {
    keepScrollPosition();
    window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    return;
  }
  window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
};
