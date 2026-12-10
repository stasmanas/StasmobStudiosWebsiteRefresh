import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Facebook, Linkedin, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackPageView } from "@/lib/gtag";
import { studio } from "@/data/studio";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Wordmark } from "./wordmark";
import { AdventSnow } from "./advent-snow";

const Header = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: "/work", label: t("nav.work") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/culture", label: t("nav.culture") },
    { to: "/studio", label: t("nav.studio") },
    { to: "/contact", label: t("nav.contact") },
  ];

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="shell flex h-[68px] items-center justify-between gap-6">
        <Wordmark />

        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "group relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full",
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden md:inline-flex" />
          <Link
            to="/contact"
            className="hidden items-center gap-1.5 rounded-sm border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent lg:inline-flex"
          >
            {t("nav.startProject")}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-border bg-background md:hidden">
          <div className="shell flex flex-col py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-between border-b border-border/70 py-4 font-display text-3xl",
                    isActive ? "text-accent" : "text-foreground",
                  )
                }
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4" />
              </NavLink>
            ))}
            <div className="flex items-center justify-between gap-4 pt-5">
              <a
                href={`mailto:${studio.contacts.email}`}
                className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground"
              >
                {studio.contacts.email}
              </a>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  const { t } = useTranslation();

  const navItems = [
    { to: "/", label: t("nav.home") },
    { to: "/work", label: t("nav.work") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/culture", label: t("nav.culture") },
    { to: "/studio", label: t("nav.studio") },
    { to: "/contact", label: t("nav.contact") },
    { to: "/culture/policy", label: t("nav.policy") },
  ];

  return (
    <footer className="mt-24 border-t border-border">
      <div className="shell py-14">
        <div className="mb-12 flex items-center gap-4 border-b border-border pb-10">
          <span aria-hidden="true" className="tick" />
          <p className="motto max-w-2xl text-[clamp(1.35rem,3vw,2.15rem)]">{t("brand.motto")}</p>
        </div>

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("footer.blurb", { tagline: t("brand.tagline"), year: studio.founded })}
            </p>
            <a
              href={`mailto:${studio.contacts.email}`}
              className="mt-6 inline-flex items-center gap-2 font-display text-2xl text-foreground transition-colors hover:text-accent"
            >
              {studio.contacts.email}
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <div className="mt-7">
              <p className="eyebrow">{t("footer.follow")}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {studio.social.map((item) => {
                  const Icon = item.network === "linkedin" ? Linkedin : Facebook;
                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-3 w-3" />
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">{t("footer.navigate")}</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">{t("footer.studioLabel")}</p>
            <address className="mt-4 space-y-1 text-sm not-italic text-muted-foreground">
              {studio.contacts.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <a
                href={`tel:${studio.contacts.phoneHref}`}
                className="mt-3 block transition-colors hover:text-foreground"
              >
                {studio.contacts.phone}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            {t("footer.copyright", {
              year: new Date().getFullYear(),
              name: studio.name,
            })}
          </span>
          <span>{t("brand.claim")}</span>
        </div>
      </div>
    </footer>
  );
};

interface SiteLayoutProps {
  children: ReactNode;
}

export const SiteLayout = ({ children }: SiteLayoutProps) => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch {
      window.scrollTo(0, 0);
    }
    trackPageView(pathname, i18n.resolvedLanguage ?? i18n.language);
  }, [pathname, i18n.resolvedLanguage, i18n.language]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <AdventSnow />
    </div>
  );
};
