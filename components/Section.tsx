import type { ReactNode } from "react";
import { FadeIn } from "@/components/animations/FadeIn";

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  title,
  subtitle,
  action,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`mt-8 mb-12 first:mt-0 first-of-type:mt-0 sm:mt-12 sm:mb-16 ${className}`}
    >
      <FadeIn direction="up" duration={0.4}>
        <div className="mb-6 flex flex-col justify-between gap-2 border-b border-border pb-3 sm:mb-8 sm:flex-row sm:items-end sm:pb-4">
          <div className="">
            <h2 className="font-serif text-xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0 pt-1 sm:pt-0">{action}</div>}
        </div>
        {children}
      </FadeIn>
    </section>
  );
}
