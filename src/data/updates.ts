export interface StudioUpdate {
  /** Translation key stem: updates.<key>.title / .text */
  key:
    | "releaseTwo"
    | "culturePolicy"
    | "newMark"
    | "advent"
    | "trashSignal"
    | "sjaskunas"
    | "myrioramaReborn"
    | "audiozinasTarp"
    | "prayOnMandala";
  date: string;
  channel: "linkedin" | "facebook";
  href: string;
}

/** Studio notes that mirror what we post on the company pages. */
const entries: StudioUpdate[] = [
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
    key: "myrioramaReborn",
    date: "2026-12-04",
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
    date: "2026-09-26",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
  {
    key: "sjaskunas",
    date: "2026-09-03",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
  {
    key: "prayOnMandala",
    date: "2026-10-25",
    channel: "facebook",
    href: "https://www.facebook.com/profile.php?id=61595775664818",
  },
  {
    key: "audiozinasTarp",
    date: "2026-12-07",
    channel: "linkedin",
    href: "https://www.linkedin.com/company/5385647",
  },
];

/** Newest first; equal dates keep the order they were published in. */
export const updates: StudioUpdate[] = [...entries].sort((a, b) => b.date.localeCompare(a.date));
