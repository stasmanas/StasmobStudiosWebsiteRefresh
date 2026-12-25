import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight, Facebook, Linkedin, Play } from "lucide-react";
import { SiteLayout } from "@/components/site/site-layout";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { LiveFrame } from "@/components/site/live-frame";
import { updates } from "@/data/updates";
import { greeting, strawGardenUrl } from "@/data/greeting";
import { SITE_URL } from "@/lib/page-meta";
import { studio } from "@/data/studio";
import { useStudioUpdates } from "@/i18n/updates-copy";

/** Notes mark words with [[double brackets]] when they link to further reading. */
const renderNote = (text?: string) => {
  if (!text) return null;
  return text.split(/(\[\[[^\]]+\]\])/g).map((part, index) =>
    part.startsWith("[[") ? (
      <a
        key={index}
        href={strawGardenUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
      >
        {part.slice(2, -2)}
      </a>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
};

const channels = [
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/5385647",
    icon: Linkedin,
  },
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/stasmobstudios",
    icon: Facebook,
  },
];

const Blog = () => {
  const { t, i18n } = useTranslation();
  const texts = useStudioUpdates();
  const locale = i18n.resolvedLanguage ?? "en";
  const [film, setFilm] = useState<string | null>(null);

  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <SiteLayout>
      <section className="shell pt-14 sm:pt-20">
        <Reveal>
          <p className="eyebrow">{t("blog.eyebrow")}</p>
          <h1 className="mt-5 display text-[clamp(2.6rem,6.5vw,5.2rem)] text-foreground">
            {t("blog.title1")}
            <br /> {t("blog.title2")}
          </h1>
        </Reveal>
        <Reveal delay={80} className="mt-10 border-t border-border pt-8">
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {t("blog.intro")}
          </p>
        </Reveal>
      </section>

      <section className="shell pt-16">
        <Reveal>
          <SectionHeading index="01" title={t("blog.feedTitle")} description={t("blog.feedDesc")} />
        </Reveal>

        <div className="mt-8">
          {updates.map((update, index) => {
            const text = texts.find((item) => item.key === update.key);
            const Icon = update.channel === "linkedin" ? Linkedin : Facebook;
            // Notes can point at the studio's own pages or at the channel post.
            const internal = update.href.startsWith(SITE_URL);
            const internalPath = internal ? new URL(update.href).pathname : "";
            const host = internal ? "" : new URL(update.href).hostname;
            const channelLink = /(?:^|\.)(?:linkedin|facebook)\.com$/.test(host);
            const linkLabel = internal
              ? t("blog.readSite")
              : channelLink
                ? t("blog.read", { network: update.channel === "linkedin" ? "LinkedIn" : "Facebook" })
                : t("blog.visitSite");
            return (
              <Reveal key={update.key} delay={index * 40}>
                <article className="border-t border-border py-7">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <time
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                      dateTime={update.date}
                    >
                      {formatDate(update.date)}
                    </time>
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground">
                      <Icon className="h-3 w-3" />
                      {update.channel === "linkedin" ? "LinkedIn" : "Facebook"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-foreground sm:text-[28px]">
                    {text?.title}
                  </h3>
                  <p className="mt-2 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                    {renderNote(text?.text)}
                  </p>
                  {update.video ? (
                    <button
                      type="button"
                      onClick={() => setFilm(update.video as string)}
                      aria-label={t("greeting.open")}
                      className="group mt-5 flex items-center gap-4 rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span className="relative block w-[92px] shrink-0 overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-300 group-hover:border-accent/70">
                        <img
                          src={greeting.poster}
                          alt=""
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover:bg-black/5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFC800]/70 bg-black/50 text-[#FFC800] transition-transform duration-300 group-hover:scale-105">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          </span>
                        </span>
                      </span>
                      <span className="flex flex-col items-start gap-2">
                        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                          {t("greeting.title")} · {greeting.duration}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-sm border border-accent/50 bg-accent/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent transition-colors group-hover:border-accent group-hover:bg-accent/20">
                          {t("greeting.open")}
                          <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </span>
                    </button>
                  ) : internal ? (
                    <Link
                      to={internalPath}
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent/80"
                    >
                      {linkLabel}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ) : (
                    <a
                      href={update.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent/80"
                    >
                      {linkLabel}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="shell pt-16">
        <Reveal>
          <div className="border-t border-border pt-8">
            <p className="eyebrow">{t("blog.followTitle")}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {t("blog.followText")}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {channels.map((channel) => (
                <a
                  key={channel.key}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <channel.icon className="h-3.5 w-3.5" />
                  {channel.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="shell pt-16">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-sm border border-border bg-surface p-8 sm:p-12">
            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">{t("blog.ctaLabel")}</p>
                <h2 className="mt-3 display text-[clamp(2rem,4.4vw,3.4rem)] text-foreground">
                  {t("blog.ctaTitle")}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t("blog.ctaText")}
                </p>
              </div>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {t("blog.ctaButton")}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <LiveFrame
        open={Boolean(film)}
        src=""
        videoSrc={film ?? undefined}
        title={t("greeting.title")}
        kind="video"
        showExternal={false}
        aspect={greeting.aspect}
        onClose={() => setFilm(null)}
      />
    </SiteLayout>
  );
};

export default Blog;
