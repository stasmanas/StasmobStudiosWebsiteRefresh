import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
  link?: { to: string; label: string };
  action?: ReactNode;
  className?: string;
}

export const SectionHeading = ({
  index,
  title,
  description,
  link,
  action,
  className,
}: SectionHeadingProps) => (
  <div className={cn("relative border-t border-border pt-7", className)}>
    {/* Copper tick marks where each numbered chapter opens. */}
    <span aria-hidden="true" className="absolute -top-px left-0 h-px w-14 bg-accent" />

    <div className="grid gap-5 md:grid-cols-[56px_1fr_auto] md:items-start md:gap-8">
      <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.2em] text-accent">
        {index}
      </span>

      <div className="max-w-2xl">
        <h2 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <div className="md:pt-2">
        {link ? (
          <Link
            to={link.to}
            className="group inline-flex items-center gap-2 border-b border-border pb-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            {link.label}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        ) : (
          action
        )}
      </div>
    </div>
  </div>
);
