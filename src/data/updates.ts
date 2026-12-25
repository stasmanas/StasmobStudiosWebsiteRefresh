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
    | "prayOnMandala"
    | "releaseTwoOne"
    | "greeting";
  date: string;
  channel: "linkedin" | "facebook";
  href: string;
  /** Hosted film opened by the note's action instead of an external link. */
  video?: string;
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
    href: "https://stasmobstudios.com/culture",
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
    href: "https://stasmobstudios.com/work/myriorama",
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
    href: "https://www.linkedin.com/company/trashsignal/",
  },
  {
    key: "sjaskunas",
    date: "2026-09-03",
    channel: "linkedin",
    href: "https://immigrantvoiceinhr.com",
  },
  {
    key: "greeting",
    date: "2026-12-25",
    channel: "facebook",
    href: "https://www.facebook.com/stasmobstudios",
    video: "/video/greeting.mp4",
  },
  {
    key: "releaseTwoOne",
    date: "2026-12-23",
    channel: "facebook",
    href: "https://www.facebook.com/stasmobstudios",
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
    href: "https://stasmobstudios.com/work/audiozinas",
  },
];

/** Newest first; equal dates keep the order they were published in. */
export const updates: StudioUpdate[] = [...entries].sort((a, b) => b.date.localeCompare(a.date));
