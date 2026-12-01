const CALENDLY_URL = "https://calendly.com/stasmanas";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

/**
 * Opens the Calendly scheduling popup. Falls back to a new tab when the external
 * widget script has not loaded yet (or is blocked).
 */
export const openCalendlyPopup = () => {
  if (typeof window !== "undefined" && window.Calendly) {
    window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    return;
  }
  window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
};
