import { useEffect } from "react";

/** Canonical origin used for absolute URLs in metadata. */
export const SITE_URL = "https://stasmobstudios.com";

const SITE_NAME = "StasMobStudios";

const LOCALE_TAGS: Record<string, string> = {
  en: "en_US",
  lt: "lt_LT",
  de: "de_DE",
  fr: "fr_FR",
  ru: "ru_RU",
};

/** Open Graph locale tag for an i18n language code. */
export const localeTag = (language: string) => LOCALE_TAGS[language] ?? LOCALE_TAGS.en;

export interface PageMeta {
  title: string;
  description: string;
  /** Site-relative route, e.g. /work/trakai. */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  locale?: string;
  imageWidth?: number;
  imageHeight?: number;
}

interface ManagedTag {
  el: Element;
  attribute: "content" | "href";
  previous: string | null;
}

const absolute = (path: string) => new URL(path, SITE_URL).toString();

/**
 * Route-level document metadata. Keeps the head in sync with the page the
 * visitor is on and restores the previous values when the route changes.
 */
export const usePageMeta = (meta: PageMeta | null) => {
  const title = meta?.title ?? "";
  const description = meta?.description ?? "";
  const path = meta?.path ?? "/";
  const image = meta?.image;
  const imageAlt = meta?.imageAlt;
  const type = meta?.type ?? "website";
  const locale = meta?.locale ?? LOCALE_TAGS.en;
  const imageWidth = meta?.imageWidth ?? 1400;
  const imageHeight = meta?.imageHeight ?? 1050;

  useEffect(() => {
    if (!title) return;

    const managed: ManagedTag[] = [];
    const previousTitle = document.title;

    const setMeta = (attribute: "name" | "property", name: string, value: string) => {
      if (!value) return;
      const selector = `meta[${attribute}="${name}"]`;
      const existing = document.head.querySelector(selector);
      if (existing) {
        managed.push({ el: existing, attribute: "content", previous: existing.getAttribute("content") });
        existing.setAttribute("content", value);
        return;
      }
      const el = document.createElement("meta");
      el.setAttribute(attribute, name);
      el.setAttribute("content", value);
      document.head.appendChild(el);
      managed.push({ el, attribute: "content", previous: null });
    };

    const setLink = (rel: string, href: string) => {
      const selector = `link[rel="${rel}"]`;
      const existing = document.head.querySelector(selector);
      if (existing) {
        managed.push({ el: existing, attribute: "href", previous: existing.getAttribute("href") });
        existing.setAttribute("href", href);
        return;
      }
      const el = document.createElement("link");
      el.setAttribute("rel", rel);
      el.setAttribute("href", href);
      document.head.appendChild(el);
      managed.push({ el, attribute: "href", previous: null });
    };

    const url = absolute(path);
    const imageUrl = image ? absolute(image) : "";

    document.title = title;

    setMeta("name", "description", description);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:type", type);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:locale", locale);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setLink("canonical", url);

    if (imageUrl) {
      const alt = imageAlt ?? title;
      setMeta("property", "og:image", imageUrl);
      setMeta("property", "og:image:alt", alt);
      setMeta("property", "og:image:width", String(imageWidth));
      setMeta("property", "og:image:height", String(imageHeight));
      setMeta("name", "twitter:image", imageUrl);
      setMeta("name", "twitter:image:alt", alt);
    }

    return () => {
      document.title = previousTitle;
      for (let i = managed.length - 1; i >= 0; i -= 1) {
        const { el, attribute, previous } = managed[i];
        if (previous === null) el.remove();
        else el.setAttribute(attribute, previous);
      }
    };
  }, [title, description, path, image, imageAlt, type, locale, imageWidth, imageHeight]);
};
