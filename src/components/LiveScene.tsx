import { useEffect, useState } from "react";
import {
  CalendarClock,
  Check,
  FileText,
  Lock,
  Mic,
  Phone,
  type LucideIcon,
} from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import { useInView, useReducedMotion, useTicker, useTyped } from "./ui";
import { cn } from "@/lib/utils";
import { logo } from "./logos";

type Source = [LucideIcon | string, string, string];
type Scenario = {
  tab: string;
  trigger: { mark: LucideIcon | string; label: string; text: string };
  agent: string;
  sources: Source[];
  result: string;
  chips: string[];
  question: string;
};

const scenarios: Scenario[] = [
  {
    tab: "Offerte uit rapport",
    trigger: { mark: logo.outlook, label: "Nieuwe mail · 07:42", text: "Garagebedrijf Meijer: \u201cGraag een offerte voor de sanering, het rapport zit in de bijlage.\u201d" },
    agent: "Offertemaker",
    sources: [
      [logo.outlook, "Outlook", "Aanvraag van Garagebedrijf Meijer"],
      [FileText, "Inventarisatierapport.pdf", "14 pagina's"],
      [logo.excel, "Tarieven 2026.xlsx", "Uw eigen tarieven"],
      [logo.exact, "Exact", "Klantgegevens"],
    ],
    result: "Conceptofferte klaar: 4 posten, € 7.863 excl. btw. Bij elke regel staat de pagina uit het rapport.",
    chips: ["rapport p. 4", "rapport p. 7", "Tarieven 2026"],
    question: "Is de dakrand bereikbaar met een hoogwerker?",
  },
  {
    tab: "Verslag bouwvergadering",
    trigger: { mark: Mic, label: "Opname binnen · 10:18", text: "Bouwvergadering Dorpsstraat 12, 42 minuten, opgenomen op de telefoon" },
    agent: "Verslaglegger",
    sources: [
      [Mic, "Opname", "Bouwvergadering, 42 minuten"],
      [logo.outlook, "Outlook-agenda", "Deelnemers en project"],
      [logo.sharepoint, "SharePoint", "Projectmap en vorige verslagen"],
      [logo.hubspot, "HubSpot", "Contactpersonen"],
    ],
    result: "Verslag klaar met 6 actiepunten, elk met een naam en een datum. De conceptmail aan de opdrachtgever staat klaar.",
    chips: ["opname 12:40", "opname 31:05", "verslag 3 dec"],
    question: "Moet het meerwerk aan de dakrand in de offerte?",
  },
  {
    tab: "Offertes opvolgen",
    trigger: { mark: CalendarClock, label: "Vaste controle · maandag 08:00", text: "Offertes van vorige maand die nog geen reactie hebben" },
    agent: "Opvolger",
    sources: [
      [logo.outlook, "Outlook", "Verzonden offertes"],
      [logo.exact, "Exact", "Openstaande offertes"],
      [Phone, "Belnotities", "Laatste contact"],
      [logo.outlook, "Outlook-agenda", "Wie heeft tijd"],
    ],
    result: "3 offertes zonder reactie, samen € 14.455. De nabelmails staan klaar, de oudste bovenaan.",
    chips: ["offerte 2026-041", "mail 12 nov", "belnotitie 18 nov"],
    question: "Zal ik de nabelmails inplannen voor maandag 8:00?",
  },
];

const STEPS = 24; // ticks per scenario
const TICK = 600; // ms

// Rijhoogtes van de bronnenkaart, zodat de lijnen precies aansluiten.
const ROW_Y = [80, 140, 200, 260];
const HUB_Y = 170;

export function LiveScene() {
  const [ref, inView] = useInView<HTMLDivElement>(false, 0.25);
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const s = scenarios[idx];
  const tick = useTicker(STEPS, TICK, inView && !reduced, idx);
  const t = reduced ? STEPS : tick;

  useEffect(() => {
    if (!reduced && tick >= STEPS) {
      const n = setTimeout(() => setIdx((i) => (i + 1) % scenarios.length), 400);
      return () => clearTimeout(n);
    }
  }, [tick, reduced]);

  // bron i: 0 = wacht, 1 = leest, 2 = klaar
  const srcState = (i: number) => (t >= 6 + i * 1.5 + 1.5 ? 2 : t >= 5 + i * 1.5 ? 1 : 0);
  const reading = t >= 5 && t < 12;
  const writing = t >= 12;
  const result = useTyped(s.result, writing && !reduced, 16);
  const resultShown = reduced ? s.result : result;
  const done = resultShown.length >= s.result.length;

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl border border-border bg-muted bg-dots p-4 sm:p-8 lg:p-10">
      {/* wat er binnenkomt: niemand typt iets */}
      <div className="mx-auto mb-8 max-w-[720px]">
        <div key={idx} className="rise flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 shadow-float">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-primary">
            {typeof s.trigger.mark === "string" ? <img src={s.trigger.mark} alt="" className="size-5 object-contain" /> : <s.trigger.mark size={18} strokeWidth={1.5} />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] text-muted-foreground">{s.trigger.label}</span>
            <span className="block text-[15px] leading-snug">{s.trigger.text}</span>
          </span>
          <span
            className={cn(
              "hidden shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors sm:inline-flex",
              t >= 3 ? "bg-accent text-primary" : "bg-muted text-muted-foreground",
            )}
          >
            {t >= 3 && <img src={iconMark} alt="" className="size-3.5" />}
            {t >= 3 ? "Hubari start vanzelf" : "Binnengekomen"}
          </span>
        </div>
        <p className="mt-3 text-center text-[13px] text-muted-foreground">Niemand hoeft iets te typen. Hubari ziet het binnenkomen en begint.</p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-0">
        {/* bronnen */}
        <div className="relative z-10 rounded-xl border border-border bg-background p-3 shadow-float lg:h-[300px]">
          <div className="mb-2 flex h-8 items-center justify-between px-1 text-[13px] text-muted-foreground">
            <span>Bronnen</span>
            <span>{[0, 1, 2, 3].filter((i) => srcState(i) === 2).length} van 4 gelezen</span>
          </div>
          <ul className="space-y-1">
            {s.sources.map(([I, name, sub], i) => {
              const st = srcState(i);
              return (
                <li
                  key={name + idx}
                  className={cn(
                    "flex h-14 items-center gap-3 rounded-lg px-2 transition-all duration-300",
                    st === 0 && "opacity-45",
                    st === 1 && "bg-accent",
                  )}
                >
                  <span className={cn("flex size-8 items-center justify-center rounded-md border border-border bg-background", st > 0 && "text-primary")}>
                    {typeof I === "string" ? <img src={I} alt="" className="size-[18px] object-contain" /> : <I size={16} strokeWidth={1.5} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold leading-tight">{name}</span>
                    <span className="block truncate text-[12px] text-muted-foreground">{sub}</span>
                  </span>
                  {st === 1 && <span className="size-2 animate-pulse rounded-full bg-primary" />}
                  {st === 2 && <Check size={16} strokeWidth={2} className="text-ok" />}
                </li>
              );
            })}
          </ul>
        </div>

        {/* stroom */}
        <div className="relative hidden h-[300px] lg:block" aria-hidden>
          <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            {ROW_Y.map((y, i) => (
              <path
                key={i}
                d={`M0 ${y} C 70 ${y}, 70 ${HUB_Y}, 100 ${HUB_Y}`}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                className={cn("transition-opacity duration-500", srcState(i) > 0 ? "flow opacity-80" : "opacity-15")}
              />
            ))}
            <path
              d={`M100 ${HUB_Y} L200 ${HUB_Y}`}
              stroke="var(--primary)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              className={cn("transition-opacity duration-500", writing ? "flow opacity-90" : "opacity-15")}
            />
          </svg>
          <span
            className="absolute left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background shadow-float"
            style={{ top: HUB_Y }}
          >
            {(reading || (writing && !done)) && !reduced && <span className="pulse-ring absolute inset-0 rounded-full border border-primary" />}
            <img src={iconMark} alt="" className="size-8" />
          </span>
        </div>

        {/* resultaat */}
        <div className="relative z-10 rounded-xl border border-border bg-background p-4 shadow-float lg:min-h-[300px]">
          <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
            <span className="flex items-center gap-2 text-[14px] font-semibold">
              <img src={iconMark} alt="" className="size-5" /> Hubari · {s.agent}
            </span>
            <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <span className={cn("size-1.5 rounded-full", done ? "bg-ok" : t >= 5 ? "animate-pulse bg-primary" : "bg-border")} />
              {done ? "Klaar, met bronnen" : writing ? "Schrijft concept…" : reading ? "Leest bronnen…" : "Wacht op opdracht"}
            </span>
          </div>
          <p className="mt-4 min-h-[72px] text-[15px] leading-relaxed">
            {resultShown}
            {writing && !done && <span className="caret" />}
          </p>
          <div className="mt-3 flex min-h-[28px] flex-wrap gap-2">
            {done &&
              s.chips.map((c, i) => (
                <span key={c} className="rise inline-flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-[12px] text-muted-foreground" style={{ animationDelay: `${i * 120}ms` }}>
                  <FileText size={12} strokeWidth={1.5} /> {c}
                </span>
              ))}
          </div>
          <div className={cn("mt-4 rounded-lg bg-accent p-3 transition-all duration-500", done ? "opacity-100" : "translate-y-1 opacity-0")}>
            <p className="text-[12px] font-semibold text-primary">Eén vraag voor u</p>
            <p className="mt-1 text-[14px]">{s.question}</p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-md bg-primary px-3 py-1 text-[12px] font-semibold text-white">Goedkeuren</span>
              <span className="rounded-md border border-border bg-background px-3 py-1 text-[12px] font-semibold">Aanpassen</span>
            </div>
          </div>
        </div>
      </div>

      {/* onderbalk: status + tabs */}
      <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-[12px] transition-opacity", done ? "opacity-100" : "opacity-0")}>
          <Lock size={12} strokeWidth={1.75} className="text-ok" /> Concept, er is niets verstuurd
        </span>
        <div className="flex gap-1 rounded-lg border border-border bg-background p-1" role="tablist" aria-label="Voorbeelden">
          {scenarios.map((x, i) => (
            <button
              key={x.tab}
              type="button"
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={cn(
                "relative overflow-hidden rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors",
                i === idx ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {x.tab}
              {i === idx && !reduced && (
                <span key={idx} className="progress absolute inset-x-0 bottom-0 h-0.5 bg-primary" style={{ animationDuration: `${STEPS * TICK + 400}ms` }} />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
