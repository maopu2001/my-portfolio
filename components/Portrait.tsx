import Image from "next/image";
import { getCdnUrl } from "@/lib/cdn";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

type PortraitProps = {
  variant: "headshot" | "primary" | "header";
  priority?: boolean;
  className?: string;
};

export function Portrait({
  variant,
  priority = false,
  className,
}: PortraitProps) {
  const portrait = profile.portrait;
  const rawSrc =
    variant === "headshot" || variant === "header"
      ? (portrait?.headshot ?? portrait?.primary)
      : (portrait?.primary ?? portrait?.headshot);
  const src = getCdnUrl(rawSrc);
  const alt = portrait?.alt ?? `Portrait of ${profile.name}`;

  if (variant === "headshot") {
    return (
      <div
        className={cn(
          "relative aspect-square portrait-hero-glow select-none",
          className,
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            unoptimized
            sizes="(max-width: 639px) 104px, (max-width: 767px) 128px, (max-width: 1023px) 176px, 224px"
            className="portrait-cutout-fade object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex size-full items-center justify-center rounded-full bg-linear-to-b from-muted to-card font-serif text-3xl font-bold tracking-tight text-accent-strong/80 md:text-4xl lg:text-5xl"
          >
            MAO
          </div>
        )}
      </div>
    );
  }

  if (variant === "header") {
    return (
      <div
        className={cn(
          "relative aspect-square border border-border group-hover:border-accent/50 rounded-full select-none overflow-hidden bg-white/70",
          className,
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            unoptimized
            sizes="(max-width: 639px) 104px, (max-width: 767px) 128px, (max-width: 1023px) 176px, 224px"
            className=" object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex size-full items-center justify-center rounded-full bg-linear-to-b from-muted to-card font-serif text-3xl font-bold tracking-tight text-accent-strong/80 md:text-4xl lg:text-5xl"
          >
            MAO
          </div>
        )}
      </div>
    );
  }

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm",
        className,
      )}
    >
      <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-border/60 bg-linear-to-b from-primary/10 via-muted/50 to-card">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            unoptimized
            sizes="(max-width: 1024px) 320px, 320px"
            className="object-cover object-top portrait-cutout-glow"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex size-full flex-col items-center justify-center gap-2 bg-linear-to-b from-muted/80 to-card select-none"
          >
            <span className="font-serif text-4xl font-bold tracking-tight text-accent-strong/75">
              MAO
            </span>
            <span className="font-mono text-[0.68rem] text-faint">
              Portrait
            </span>
          </div>
        )}
      </div>
    </figure>
  );
}
