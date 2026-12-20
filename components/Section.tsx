import type { ReactNode } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { MaskReveal } from "@/components/animations/MaskReveal";
import { RuleDraw } from "@/components/animations/RuleDraw";

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  /** Semantic heading level — use "h1" on pages without another top-level h1. */
  as?: "h1" | "h2";
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  title,
  subtitle,
  action,
  as = "h2",
  children,
  className = "",
}: SectionProps) {
  const Heading = as;

  return (
    <section
      id={id}
      className={`mt-10 mb-14 first:mt-0 first-of-type:mt-0 sm:mt-14 sm:mb-18 ${className}`}
    >
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col justify-between gap-2 pb-3 sm:flex-row sm:items-end sm:pb-4">
          <div>
            <Heading className="font-serif text-xl font-bold tracking-tight text-foreground sm:text-3xl">
              <MaskReveal trigger={as === "h1" ? "mount" : "inView"}>
                {title}
              </MaskReveal>
            </Heading>
            {subtitle && (
              <FadeIn
                direction="up"
                distance={10}
                delay={0.09}
                className="mt-1"
              >
                <p className="w-full text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {subtitle}
                </p>
              </FadeIn>
            )}
          </div>
          {action && (
            <FadeIn
              direction="left"
              distance={14}
              delay={0.12}
              className="shrink-0 self-start pt-1 sm:self-auto sm:pt-0"
            >
              {action}
            </FadeIn>
          )}
        </div>
        <RuleDraw delay={0.08} />
      </div>
      {children}
    </section>
  );
}
