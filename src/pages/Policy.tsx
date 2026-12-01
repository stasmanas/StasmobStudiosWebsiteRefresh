import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Mail } from "lucide-react";
import { SiteLayout } from "@/components/site/site-layout";
import { Reveal } from "@/components/site/reveal";
import { studio } from "@/data/studio";
import { usePolicySections } from "@/i18n/culture-copy";

const Policy = () => {
  const { t } = useTranslation();
  const sections = usePolicySections();

  return (
    <SiteLayout>
      <section className="shell pt-14 sm:pt-20">
        <Reveal>
          <Link
            to="/culture"
            className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            {t("policy.back")}
          </Link>
          <p className="eyebrow mt-6">{t("policy.eyebrow")}</p>
          <h1 className="mt-5 display text-[clamp(2.4rem,5.6vw,4.4rem)] text-foreground">
            {t("policy.title1")}
            <br /> {t("policy.title2")}
          </h1>
        </Reveal>

        <Reveal
          delay={80}
          className="mt-10 grid gap-6 border-t border-border pt-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {t("policy.updated")}
          </p>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{t("policy.intro")}</p>
        </Reveal>
      </section>

      <section className="shell mt-14">
        <div className="mx-auto max-w-3xl">
          {sections.map((section, index) => (
            <Reveal key={section.key} delay={index * 30}>
              <article className="border-t border-border py-8">
                <div className="grid gap-4 sm:grid-cols-[56px_1fr] sm:gap-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl leading-tight text-foreground">
                      {section.title}
                    </h2>
                    {section.text.split("\n\n").map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-6">
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl text-foreground">{t("policy.contact.title")}</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {t("policy.contact.text")}
              </p>
            </div>
            <a
              href={`mailto:${studio.contacts.email}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" />
              {t("policy.contact.button")}
            </a>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
};

export default Policy;
