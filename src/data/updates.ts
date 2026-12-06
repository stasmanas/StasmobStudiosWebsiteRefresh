export interface StudioUpdate {
  /** Translation key stem: updates.<key>.title / .text */
  key: "releaseTwo" | "culturePolicy" | "newMark" | "advent" | "trashSignal" | "sjaskunas";
  date: string;
  channel: "linkedin" | "facebook";
  href: string;
}

/** Studio notes that mirror what we post on the company pages. */
export const updates: StudioUpdate[] = [
  {
    key: "newMark",
    date: "2026-11-22",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
  {
    key: "culturePolicy",
    date: "2026-11-24",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
  {
    key: "releaseTwo",
    date: "2026-12-01",
    channel: "facebook",
    href: "https://www.facebook.com/stasmobstudios",
  },
  {
    key: "advent",
    date: "2026-12-04",
    channel: "facebook",
    href: "https://www.facebook.com/stasmobstudios",
  },
  {
    key: "trashSignal",
    date: "2026-12-06",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
  {
    key: "sjaskunas",
    date: "2026-12-06",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
];
