import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/site-layout";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { studio } from "@/data/studio";
import { useCultureInvestPoints, useCulturePrinciples } from "@/i18n/culture-copy";

const Culture = () => {
  const { t } = useTranslation();
  const principles = useCulturePrinciples();
  const investPoints = useCultureInvestPoints();

  return (
    <SiteLayout>
      <section className="shell pt-14 sm:pt-20">
        <Reveal>
          <p className="eyebrow">{t("culture.eyebrow")}</p>
          <h1 className="mt-5 display text-[clamp(2.6rem,6.5vw,5.2rem)] text-foreground">
            {t("culture.title1")}
            <br /> {t("culture.title2")}
          </h1>
        </Reveal>

        <Reveal
          delay={80}
          className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
        >
          <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground">
            {t("culture.intro")}
          </p>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{t("culture.lead")}</p>
        </Reveal>
      </section>

      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="01"
            title={t("culture.origin.title")}
            description={t("culture.origin.desc")}
          />
        </Reveal>
        <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="text-[15px] leading-relaxed text-foreground/85">
              {t("culture.origin.p1")}
            </p>
          </Reveal>
          <Reveal delay={60} className="space-y-4">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t("culture.origin.p2")}
            </p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t("culture.origin.p3")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="02"
            title={t("culture.principles.title")}
            description={t("culture.principles.desc")}
          />
        </Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal key={principle.key} delay={index * 40}>
              <div className="border-t border-border pt-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-2xl leading-tight text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {principle.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="03"
            title={t("culture.merge.title")}
            description={t("culture.merge.desc")}
          />
        </Reveal>
        <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t("culture.merge.p1")}
            </p>
          </Reveal>
          <Reveal delay={60}>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t("culture.merge.p2")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="shell pt-20">
        <Reveal>
          <SectionHeading
            index="04"
            title={t("culture.invest.title")}
            description={t("culture.invest.desc")}
          />
        </Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {investPoints.map((point, index) => (
            <Reveal key={point.key} delay={index * 40}>
              <div className="border-t border-border pt-5">
                <h3 className="font-display text-xl leading-tight text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {point.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={80}>
          <p className="mt-8 max-w-2xl border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground/80">
            {t("culture.invest.note")}
          </p>
        </Reveal>
      </section>

      <section className="shell pt-20">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-sm border border-border bg-surface p-8 sm:p-12">
            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">{t("culture.cta.label")}</p>
                <h2 className="mt-3 display text-[clamp(2rem,4.4vw,3.4rem)] text-foreground">
                  {t("culture.cta.title1")}
                  <br /> {t("culture.cta.title2")}
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {t("culture.cta.button")}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/culture/policy"
                  className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t("culture.cta.policy")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`mailto:${studio.contacts.email}`}
                  className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {studio.contacts.email}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
};

export default Culture;
