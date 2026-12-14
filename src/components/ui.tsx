import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const icon = { size: 20, strokeWidth: 1.5 } as const;

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1264px] px-6 md:px-8", className)}>{children}</div>;
}

export function Section({ id, alt, children, className }: { id?: string; alt?: boolean; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("py-16 md:py-32", alt ? "bg-muted" : "bg-background", className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** Zichtbaar in beeld? Eenmalig (voor fade-in) of doorlopend (om animaties te pauzeren). */
export function useInView<T extends Element>(once = true, threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);
  return [ref, inView] as const;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Telt van 0 tot `steps` met `interval` ms per stap zolang `running`; begint opnieuw bij `resetKey`. */
export function useTicker(steps: number, interval: number, running: boolean, resetKey: unknown = 0) {
  const [tick, setTick] = useState(0);
  useEffect(() => setTick(0), [resetKey]);
  useEffect(() => {
    if (!running || tick >= steps) return;
    const t = setTimeout(() => setTick((n) => n + 1), interval);
    return () => clearTimeout(t);
  }, [tick, steps, interval, running]);
  return tick;
}

/** Typt `text` letter voor letter zolang `running`. */
export function useTyped(text: string, running: boolean, speed = 28) {
  const [n, setN] = useState(0);
  useEffect(() => setN(0), [text]);
  useEffect(() => {
    if (!running || n >= text.length) return;
    const t = setTimeout(() => setN((x) => x + 1), speed);
    return () => clearTimeout(t);
  }, [n, text, running, speed]);
  return text.slice(0, n);
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("reveal", inView && "is-visible", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-sm font-semibold text-primary">{children}</p>;
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("max-w-[760px] text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]", className)}>
      {children}
    </h2>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mt-6 max-w-[600px] text-lg leading-[1.6] text-muted-foreground", className)}>{children}</p>;
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-7 items-center rounded-full bg-accent px-3 text-[13px] font-semibold text-primary", className)}>
      {children}
    </span>
  );
}

const btnBase =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ButtonLink({ href, children, variant = "primary", className }: { href: string; children: ReactNode; variant?: "primary" | "secondary"; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        btnBase,
        variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary-hover" : "border border-border bg-background text-foreground hover:bg-muted",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function BrowserFrame({
  src,
  alt,
  className,
  caption = "Voorbeeld met fictieve gegevens.",
  priority,
  maxHeight,
}: {
  src: string;
  alt: string;
  className?: string;
  caption?: string | null;
  priority?: boolean;
  /** Toon alleen de bovenkant, met een zachte overgang onderaan. [desktop, mobiel] in px. */
  maxHeight?: [number, number];
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border border-border bg-background shadow-product">
        <div className="flex h-10 items-center gap-4 border-b border-border px-4">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>
          <div className="flex h-6 flex-1 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground sm:mx-auto sm:max-w-[320px]">
            app.hubari.nl
          </div>
          <div className="hidden w-[42px] sm:block" />
        </div>
        <div
          className={cn("relative", maxHeight && "overflow-hidden")}
          style={maxHeight ? ({ "--mh-d": `${maxHeight[0]}px`, "--mh-m": `${maxHeight[1]}px` } as React.CSSProperties) : undefined}
        >
          <img
            src={src}
            alt={alt}
            width={2880}
            height={1800}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={cn("block h-auto w-full", maxHeight && "max-h-[var(--mh-m)] object-cover object-top md:max-h-[var(--mh-d)]")}
          />
          {maxHeight && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />}
        </div>
      </div>
      {caption && <figcaption className="mt-4 text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** Rond avatar met initialen (fictieve collega's). */
export function Avatar({ initials, tone = 0, className }: { initials: string; tone?: number; className?: string }) {
  const tones = ["bg-[#f3e3d8] text-[#8a3a10]", "bg-[#e3ebe4] text-[#2f5d3f]", "bg-[#e6e3ef] text-[#4a3f7a]", "bg-[#efe9d8] text-[#6b5520]"];
  return (
    <span className={cn("inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold", tones[tone % tones.length], className)}>
      {initials}
    </span>
  );
}
