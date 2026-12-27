import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { SiteLayout } from "@/components/site/site-layout";
import { ImageViewer, ScreenshotButton } from "@/components/site/image-viewer";
import { LiveFrame } from "@/components/site/live-frame";
import { Reveal } from "@/components/site/reveal";
import { getProject, projects } from "@/data/projects";
import { studio } from "@/data/studio";
import { useCategoryNames, useProjectTexts } from "@/i18n/project-copy";
import { localeTag, usePageMeta } from "@/lib/page-meta";

/** Case-study postscripts link [[bracketed]] words to the project's own link. */
const renderPs = (text: string, href?: string) =>
  text.split(/(\[\[[^\]]+\]\])/g).map((part, index) =>
    part.startsWith("[[") && href ? (
      <a
        key={index}
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
      >
        {part.slice(2, -2)}
      </a>
    ) : (
      <span key={index}>{part.startsWith("[[") ? part.slice(2, -2) : part}</span>
    ),
  );

const ProjectDetail = () => {
  const { t, i18n } = useTranslation();
  const { slug } = useParams();
  const project = getProject(slug);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [liveOpen, setLiveOpen] = useState(false);

  useEffect(() => {
    setViewerIndex(null);
    setLiveOpen(false);
  }, [slug]);
  const texts = useProjectTexts();
  const categoryNames = useCategoryNames();
  const text = project ? texts[project.slug] : undefined;

  // Give every case study its own title, description and share card.
  usePageMeta(
    project && text
      ? {
          title: `${project.title} — ${project.year} · StasMobStudios`,
          description: text.summary,
          path: `/work/${project.slug}`,
          image: project.cover,
          imageAlt: `${project.title} — ${text.tagline}`,
          type: "article",
          locale: localeTag(i18n.resolvedLanguage ?? "en"),
        }
      : null,
  );

  if (!project || !text) {
    return (
      <SiteLayout>
        <section className="shell py-24">
          <p className="eyebrow">{t("project.notFound.eyebrow")}</p>
          <h1 className="mt-4 display text-[clamp(2.4rem,5vw,4rem)] text-foreground">
            {t("project.notFound.title")}
          </h1>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            {t("project.notFound.desc")}
          </p>
          <Link
            to="/work"
            className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {t("project.notFound.back")}
          </Link>
        </section>
      </SiteLayout>
    );
  }

  // Live sites and films open in the same fullscreen frame from the hero.
  const hasLivePreview = Boolean(project.live);
  const hasVideoPreview = !hasLivePreview && Boolean(project.video);
  const hasPreview = hasLivePreview || hasVideoPreview;
  const previewSrc = hasLivePreview
    ? (project.live as string)
    : `https://www.youtube-nocookie.com/embed/${project.video}?rel=0&modestbranding=1&playsinline=1`;
  const previewVideo = hasVideoPreview ? project.videoFile : undefined;
  const previewExternal = hasLivePreview
    ? project.liveExternal
    : `https://www.youtube.com/watch?v=${project.video}`;
  const previewLabel = hasLivePreview ? t("project.livePreview") : t("project.videoPreview");

  const gallery = project.gallery.filter((image) => image !== project.cover);
  const stacked = project.galleryLayout === "stack";
  const hasGallery = gallery.length > 1;
  const withCover = project.coverInViewer !== false;
  // Projects documented with a single screenshot show that one photo in the
  // viewer instead of the cover repeated as a second, near-identical step.
  // A screenshot can carry a short caption; it doubles as the alt text and the viewer label.
  const galleryNote = (src: string) =>
    project.galleryNoteImage === src && text.galleryNote ? text.galleryNote : undefined;
  const galleryAlt = (src: string, index: number) => {
    const note = galleryNote(src);
    return note ? `${project.title} — ${note}` : `${project.title} — ${index + 1}`;
  };
  const viewerImages = !withCover
    ? gallery.map((src, index) => ({ src, alt: galleryAlt(src, index) }))
    : gallery.length === 1
      ? [{ src: gallery[0], alt: galleryAlt(gallery[0], 0) }]
      : [
          { src: project.cover, alt: project.title },
          ...gallery.map((src, index) => ({ src, alt: galleryAlt(src, index) })),
        ];
  const viewerOffset = withCover ? 1 : 0;
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];
  const nextText = texts[next.slug];

  const meta = [
    project.client && { label: t("project.meta.client"), value: project.client },
    { label: t("project.meta.date"), value: text.date },
    { label: t("project.meta.discipline"), value: categoryNames[project.category] },
    { label: t("project.meta.tags"), value: text.tags },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <SiteLayout>
      <section className="shell pt-10 sm:pt-14">
        <Reveal>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            {t("project.back")}
          </Link>
        </Reveal>

        <Reveal
          delay={60}
          className="mt-8 grid gap-10 border-t border-border pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end"
        >
          <div>
            <p className="eyebrow">
              {categoryNames[project.category]} — {text.date}
            </p>
            <h1 className="mt-4 display text-[clamp(2.6rem,6vw,4.8rem)] text-foreground">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {text.summary}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border bg-surface">
            <ScreenshotButton
              src={project.cover}
              alt={project.title}
              loading="eager"
              action={hasPreview ? "preview" : "zoom"}
              fit="cover"
              className="absolute inset-0 h-full w-full"
              onOpen={() => (hasPreview ? setLiveOpen(true) : setViewerIndex(0))}
            >
              {hasPreview && (
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3 sm:p-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFC800] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#171310] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Play className="h-3 w-3 fill-current" />
                    {previewLabel}
                  </span>
                </span>
              )}
            </ScreenshotButton>
          </div>
        </Reveal>
      </section>

      <section className="shell mt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
          <Reveal className="space-y-5">
            {text.body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[15px] leading-[1.75] text-foreground/85 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
            {project.link && (
              <a
                href={project.link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 border-b border-accent/50 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition-colors hover:border-accent"
              >
                {t("project.visit", { site: project.link.label })}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {text.ps && (
              <p className="text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                {renderPs(text.ps, project.link?.href)}
              </p>
            )}
          </Reveal>

          <Reveal delay={80}>
            <dl className="border-t border-border">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[92px_1fr] gap-4 border-b border-border py-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {hasGallery && (
        <section className="shell mt-16">
          <Reveal>
            <p className="eyebrow border-t border-border pt-6">{t("project.gallery")}</p>
          </Reveal>
          {stacked ? (
            <div className="mx-auto mt-8 flex max-w-[1040px] flex-col gap-6">
              {gallery.map((image, index) => {
                const note = galleryNote(image);
                return (
                  <Reveal key={image} delay={index * 40}>
                    <figure className="overflow-hidden rounded-sm border border-border bg-surface">
                      <ScreenshotButton
                        src={image}
                        alt={galleryAlt(image, index)}
                        onOpen={() => setViewerIndex(index + viewerOffset)}
                      />
                      {note && (
                        <figcaption className="border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:px-5">
                          {note}
                        </figcaption>
                      )}
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {gallery.map((image, index) => {
                const note = galleryNote(image);
                return (
                  <Reveal key={image} delay={index * 50} className="mb-5 break-inside-avoid">
                    <figure className="overflow-hidden rounded-sm border border-border bg-surface">
                      <ScreenshotButton
                        src={image}
                        alt={galleryAlt(image, index)}
                        onOpen={() => setViewerIndex(index + viewerOffset)}
                      />
                      {note && (
                        <figcaption className="border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {note}
                        </figcaption>
                      )}
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          )}
        </section>
      )}

      <section className="shell mt-16">
        <Reveal>
          <Link
            to={`/work/${next.slug}`}
            className="group flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {t("project.next")}
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-tight text-foreground transition-colors group-hover:text-accent">
                {next.title}
              </h2>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">{nextText.tagline}</p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
              {next.year}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </span>
          </Link>
        </Reveal>
      </section>

      <section className="shell mt-16">
        <Reveal>
          <div className="flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">{t("project.cta")}</p>
            <a
              href={`mailto:${studio.contacts.email}`}
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {studio.contacts.email}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </section>

      {hasPreview && (
        <div className="shell mt-6">
          <button
            type="button"
            onClick={() => setLiveOpen(true)}
            className="group inline-flex items-center gap-2 rounded-sm border border-accent/60 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {hasLivePreview ? t("project.openLive") : previewLabel}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      )}

      <LiveFrame
        open={liveOpen}
        src={previewSrc}
        videoSrc={previewVideo}
        externalHref={previewExternal}
        title={project.title}
        kind={hasLivePreview ? "page" : "video"}
        onClose={() => setLiveOpen(false)}
      />

      <ImageViewer
        images={viewerImages}
        index={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onIndexChange={setViewerIndex}
      />
    </SiteLayout>
  );
};

export default ProjectDetail;
