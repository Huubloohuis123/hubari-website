import { useEffect, useState } from "react";
import { CalendarCheck, Check, FileText, Mail, Users } from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import { useInView, useReducedMotion, useTicker } from "./ui";
import { cn } from "@/lib/utils";
import { logo } from "./logos";

const transcript = [
  ["U", "Die dakrand moet er eerst af, dat zat niet in de offerte."],
  ["K", "Kunnen jullie dan nog in week 6 beginnen?"],
  ["U", "Als het meerwerk deze week rond is, ja."],
  ["K", "Stuur me dan even een prijs voor die dakrand."],
  ["U", "Doe ik. En de containers komen maandag om zeven uur."],
] as const;

const outputs = [
  { I: Mail, title: "Verslag en conceptmail", sub: "aan de opdrachtgever", to: "Outlook", mark: logo.outlook },
  { I: FileText, title: "Meerwerk dakrand", sub: "nieuwe regel in de offerte", to: "Offerte", mark: iconMark },
  { I: CalendarCheck, title: "3 taken met datum", sub: "containers maandag 7:00", to: "Outlook-agenda", mark: logo.outlook },
  { I: Users, title: "Notitie bij de klant", sub: "start week 6, als meerwerk rond is", to: "HubSpot", mark: logo.hubspot },
];

const STEPS = 26;
const TICK = 650;
const OUT_Y = [40, 130, 220, 310]; // midden van elke uitvoerkaart (px)

export function PlaudScene() {
  const [ref, inView] = useInView<HTMLDivElement>(false, 0.3);
  const reduced = useReducedMotion();
  const [loop, setLoop] = useState(0);
  const tick = useTicker(STEPS, TICK, inView && !reduced, loop);
  const t = reduced ? STEPS : tick;
  useEffect(() => {
    if (!reduced && tick >= STEPS) setLoop((n) => n + 1);
  }, [tick, reduced]);

  const lines = Math.min(transcript.length, Math.max(0, t - 1));
  const recording = t < 8;
  const processing = t >= 8 && t < 10;
  const outShown = (i: number) => t >= 10 + i * 1.5;
  const allDone = t >= 17;
  const secs = Math.min(t, 8) * 97 + 41; // loopt op tot ~13 minuten
  const clock = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl border border-border bg-muted bg-dots p-6 sm:p-10">
      <div className="grid items-center gap-10 lg:grid-cols-[270px_150px_minmax(0,1fr)] lg:gap-0">
        {/* telefoon */}
        <div className="mx-auto w-[260px] rounded-[38px] border border-[#d9d6cf] bg-[#f1efea] p-2.5 shadow-product">
          <div className="relative overflow-hidden rounded-[30px] border border-border bg-background">
            <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-[#ece9e3]" />
            <div className="px-4 pb-5 pt-3">
              <p className="text-[11px] text-muted-foreground">Dorpsstraat 12, Voorbeeldstad</p>
              <p className="text-[14px] font-semibold">Bouwplaatsoverleg</p>
              <div className="mt-4 flex items-center justify-between">
                <span className={cn("flex items-center gap-1.5 text-[12px] font-semibold", recording ? "text-primary" : "text-ok")}>
                  {recording ? <span className="size-2 animate-pulse rounded-full bg-primary" /> : <Check size={14} strokeWidth={2} />}
                  {recording ? "Opname loopt" : allDone ? "Alles klaargezet" : "Hubari zet klaar…"}
                </span>
                <span className="font-semibold tabular-nums text-[13px]">{clock}</span>
              </div>
              <div className={cn("wave mt-3 flex h-10 items-center justify-between", !recording && "opacity-30")} aria-hidden>
                {Array.from({ length: 28 }).map((_, i) => (
                  <span key={i} style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i * 83) % 900}ms`, animationPlayState: recording && !reduced ? "running" : "paused" }} />
                ))}
              </div>
              <div className="mt-4 h-[196px] space-y-2 overflow-hidden">
                {transcript.slice(0, reduced ? transcript.length : lines).map(([who, txt], i) => (
                  <div key={i} className={cn("rise flex gap-2", who === "K" && "flex-row-reverse text-right")}>
                    <span className={cn("rounded-lg px-2.5 py-1.5 text-[12px] leading-snug", who === "U" ? "bg-muted" : "bg-accent")}>{txt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* stroom */}
        <div className="relative hidden h-[350px] lg:block" aria-hidden>
          <svg viewBox="0 0 150 350" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            {OUT_Y.map((y, i) => (
              <path
                key={i}
                d={`M36 175 C 100 175, 100 ${y}, 150 ${y}`}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                className={cn("transition-opacity duration-500", outShown(i) ? "flow opacity-80" : "opacity-15")}
              />
            ))}
          </svg>
          <div className="absolute left-[36px] top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background">
            {processing && <span className="pulse-ring absolute inset-0 rounded-full border border-primary" />}
            <img src={iconMark} alt="" className="size-7" />
          </div>
        </div>

        {/* uitkomsten */}
        <div className="space-y-3 lg:h-[350px]">
          {outputs.map(({ I, title, sub, to, mark }, i) => (
            <div
              key={title}
              className={cn(
                "flex h-[80px] items-center gap-4 rounded-xl border border-border bg-background px-4 shadow-float transition-all duration-500",
                outShown(i) ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0",
              )}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <I size={18} strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold">{title}</span>
                <span className="block truncate text-[13px] text-muted-foreground">{sub}</span>
              </span>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-md border border-border px-2 py-1 text-[12px] text-muted-foreground sm:inline-flex">→ <img src={mark} alt="" className="size-3.5 object-contain" /> {to}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={cn("mt-8 flex flex-col items-center gap-2 transition-all duration-500", allDone ? "opacity-100" : "translate-y-1 opacity-0")}>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background px-4 py-2 text-[15px] font-semibold shadow-float">
          <Check size={16} strokeWidth={2} className="text-ok" />
          Klaar voordat u achter uw bureau zit
          <span className="rounded-full bg-accent px-2 py-0.5 text-[12px] text-primary">wacht op uw akkoord</span>
        </span>
        <span className="text-[13px] text-muted-foreground">Er is niets verstuurd. U kijkt het na en drukt op goedkeuren.</span>
      </div>
    </div>
  );
}

