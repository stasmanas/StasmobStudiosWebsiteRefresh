import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteLayout } from "@/components/site/site-layout";
import { ProjectCard } from "@/components/site/project-card";
import { PreviewImage } from "@/components/site/preview-image";
import { GreetingTree } from "@/components/site/greeting-tree";
import { LiveFrame } from "@/components/site/live-frame";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { featuredProjects, projects } from "@/data/projects";
import { studio, team } from "@/data/studio";
import { greeting } from "@/data/greeting";
import { inAdventSeason } from "@/lib/season";
import { useCapabilities, useTeamTexts } from "@/i18n/studio-copy";
import { useProjectTexts } from "@/i18n/project-copy";

const clients = [
  "AMVesta",
  "Zenitech",
  "Airbox Aero",
  "Gluk Media",
  "TeleSoftas",
  "Dagos",
  "Tarp festival",
  "EPMC",
  "DotStory",
  "Medinė raidė",
  "Whispers",
  "TrashSignal",
];

const Home = () => {
  const { t } = useTranslation();
  const projectTexts = useProjectTexts();
  const capabilities = useCapabilities();
  const teamTexts = useTeamTexts();
  const [greetingOpen, setGreetingOpen] = useState(false);
  const showGreeting = inAdventSeason();

  const heroWork = featuredProjects.slice(0, 6);
  const recent = projects.filter((project) => Number(project.year) >= 2023);
  const heroPlates = ["audiozinas", "myriorama", "elka"]
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  const stats = [
    { value: String(projects.length), label: t("home.stats.projects") },
    { value: String(team.length), label: t("home.stats.people") },
    { value: studio.founded, label: t("home.stats.since") },
    { value: "Vilnius", label: t("home.stats.based") },
  ];

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="shell pb-14 pt-14 sm:pt-20">
          {showGreeting && (
            <Reveal className="mb-10">
              <GreetingTree onOpen={() => setGreetingOpen(true)} />
            </Reveal>
          )}

          <Reveal className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-y border-border/80 py-3 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3 w-3 text-accent" />
              {t("home.location")}
            </span>
            <span>{t("home.since", { year: studio.founded })}</span>
            <span className="hidden sm:block">{t("home.disciplines")}</span>
          </Reveal>

          <Reveal delay={80} className="mt-10">
            <h1 className="display text-[clamp(2.8rem,8vw,7rem)] text-foreground">
              {t("home.hero.line1")}
              <br className="hidden sm:block" /> {t("home.hero.line2")}{" "}
              <em className="text-accent">{t("home.hero.accent")}</em>
            </h1>
          </Reveal>

          <Reveal delay={140} className="mt-7 flex items-start gap-3">
            <span aria-hidden="true" className="tick mt-2.5" />
            <p className="motto text-[clamp(1.2rem,2.6vw,1.9rem)]">{t("brand.motto")}</p>
          </Reveal>

          <Reveal delay={200} className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              {t("home.hero.body", { claim: t("brand.claim") })}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/work"
                className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {t("home.hero.ctaWork")}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {t("home.hero.ctaContact")}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={260} className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
            {heroPlates.map((project, index) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className={cn(
                  "group relative block aspect-[4/3] self-start overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-500 hover:border-accent/60",
                  index === 1 && "sm:mt-10",
                  index === 2 && "hidden sm:block sm:mt-20",
                )}
              >
                <PreviewImage
                  src={project.cover}
                  alt={project.title}
                  fit="cover"
                  className="absolute inset-0 h-full w-full"
                  imageClassName="transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute left-0 top-0 z-10 bg-background/85 px-2 py-1 font-mono text-[9px] tabular-nums uppercase tracking-[0.18em] text-foreground/75 backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white transition-transform duration-500 group-hover:translate-y-0">
                  {project.title}
                </span>
              </Link>
            ))}
          </Reveal>
        </div>

        {/* Client marquee */}
        <div className="relative overflow-hidden border-y border-border bg-surface py-3.5">
          <div className="marquee-track flex w-max items-center gap-9 whitespace-nowrap">
            {[...clients, ...clients].map((client, index) => (
              <span
                key={`${client}-${index}`}
                className="flex items-center gap-9 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground"
              >
                {client}
                <span className="h-1 w-1 bg-accent/70" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="01"
            title={t("home.selected.title")}
            description={t("home.selected.desc")}
            link={{ to: "/work", label: t("home.selected.link", { count: projects.length }) }}
          />
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {heroWork.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 60}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Recent */}
      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="02"
            title={t("home.recent.title")}
            description={t("home.recent.desc")}
          />
        </Reveal>
        <div className="mt-8 border-t border-border">
          {recent.map((project, index) => (
            <Reveal key={project.slug} delay={index * 50}>
              <Link
                to={`/work/${project.slug}`}
                className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-border py-6 transition-colors hover:border-accent/50 sm:grid-cols-[110px_1fr_auto]"
              >
                <span className="hidden items-center gap-2 font-mono text-[10.5px] tabular-nums uppercase tracking-[0.18em] text-muted-foreground sm:flex">
                  <span aria-hidden="true" className="h-1 w-1 bg-accent/0 transition-colors duration-300 group-hover:bg-accent" />
                  {project.year}
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02] tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {projectTexts[project.slug].tagline}{" "}
                    <span className="sm:hidden">· {project.year}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="03"
            title={t("home.capabilities.title")}
            description={t("home.capabilities.desc")}
          />
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.id} delay={index * 50}>
              <div className="group border-t border-border pt-5 transition-colors hover:border-accent/60">
                <span className="font-mono text-[10px] tabular-nums uppercase tracking-[0.2em] text-accent/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[1.65rem] leading-[1.05] tracking-[-0.015em] text-foreground">
                  {capability.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/80">
                  {capability.items}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section className="shell pt-24">
        <div className="grid gap-12 border-t border-border pt-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              <span className="tabular-nums text-accent">04</span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              {t("home.studio.label")}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.02] text-foreground">
              {t("home.studio.title1")}
              <br /> {t("home.studio.title2")}
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              {t("studio.intro")}
            </p>
            <Link
              to="/studio"
              className="group mt-7 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-foreground transition-colors hover:text-accent"
            >
              {t("home.studio.link")}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="space-y-5">
            <p className="text-[15px] leading-relaxed text-muted-foreground">{t("studio.about1")}</p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{t("studio.about2")}</p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{t("studio.about3")}</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border pt-7 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l border-border pl-4 first:border-l-0 first:pl-0">
                  <p className="font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-none tabular-nums tracking-[-0.02em] text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-mono text-[9.5px] uppercase leading-tight tracking-[0.16em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="05"
            title={t("home.team.title")}
            description={t("home.team.desc")}
            link={{ to: "/studio", label: t("home.team.link") }}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {team.slice(0, 4).map((member, index) => (
            <Reveal key={member.key} delay={index * 60}>
              <div className="group">
                <div className="relative aspect-square overflow-hidden rounded-sm border border-border bg-surface">
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    crossOrigin="anonymous"
                    className="h-full w-full object-cover opacity-80 grayscale transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-3 text-sm font-medium text-foreground">{member.name}</h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {teamTexts[member.key].role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="shell pt-24">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-sm border border-border bg-surface">
            <div className="relative z-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-16">
              <div>
                <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span className="tabular-nums text-accent">06</span>
                  <span aria-hidden="true" className="h-px w-8 bg-border/80" />
                  {t("home.contact.label")}
                </p>
                <h2 className="mt-4 display text-[clamp(2.2rem,5vw,4rem)] text-foreground">
                  {t("home.contact.title1")}
                  <br /> {t("home.contact.title2")}
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t("home.contact.body")}
                </p>
              </div>
              <div className="flex flex-col justify-end gap-5">
                <a
                  href={`mailto:${studio.contacts.email}`}
                  className="group inline-flex items-center justify-between gap-4 border-b border-border pb-3 font-display text-2xl text-foreground transition-colors hover:text-accent sm:text-3xl"
                >
                  {studio.contacts.email}
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`tel:${studio.contacts.phoneHref}`}
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {studio.contacts.phone}
                </a>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {studio.contacts.address.join(" · ")}
                </p>
                <Link
                  to="/contact"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {t("home.contact.cta")}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <LiveFrame
        open={greetingOpen}
        src=""
        videoSrc={greeting.video}
        title={t("greeting.title")}
        kind="video"
        showExternal={false}
        aspect={greeting.aspect}
        onClose={() => setGreetingOpen(false)}
      />
    </SiteLayout>
  );
};

export default Home;
