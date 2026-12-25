const CALENDLY_URL = "https://calendly.com/stasmanas";
const WIDGET_CSS = "https://assets.calendly.com/assets/external/widget.css";
const WIDGET_JS = "https://assets.calendly.com/assets/external/widget.js";
const LOAD_TIMEOUT = 4000;

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
      closePopupWidget?: () => void;
    };
  }
}

let loading: Promise<boolean> | null = null;

/**
 * The Calendly widget is fetched on demand instead of sitting in the page shell:
 * a slow or blocked scheduling host must never hold up the first paint.
 */
export const loadCalendly = (): Promise<boolean> => {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Calendly) return Promise.resolve(true);
  if (loading) return loading;

  loading = new Promise<boolean>((resolve) => {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = WIDGET_CSS;
    document.head.appendChild(style);

    const script = document.createElement("script");
    script.async = true;
    script.src = WIDGET_JS;

    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(ok && Boolean(window.Calendly));
    };
    const timer = window.setTimeout(() => finish(false), LOAD_TIMEOUT);
    script.addEventListener("load", () => finish(true));
    script.addEventListener("error", () => finish(false));
    document.head.appendChild(script);
  }).then((ok) => {
    // Let a later click try again when the first attempt timed out or was blocked.
    if (!ok) loading = null;
    return ok;
  });

  return loading;
};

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

const showPopup = () => {
  if (!window.Calendly) return false;
  keepScrollPosition();
  window.Calendly.initPopupWidget({ url: CALENDLY_URL });
  return true;
};

/**
 * Opens the Calendly scheduling popup, fetching the widget if needed. Falls back
 * to a new tab when the external widget cannot be loaded (blocked or offline).
 */
export const openCalendlyPopup = () => {
  if (typeof window === "undefined") return;
  if (showPopup()) return;

  void loadCalendly().then((ok) => {
    if (ok && showPopup()) return;
    window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
  });
};
