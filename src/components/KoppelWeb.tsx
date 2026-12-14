import { useEffect, useState } from "react";
import {
  CalendarClock,
  ClipboardList,
  FileSpreadsheet,
  Globe,
  Mic,
  Phone,
  Ruler,
  type LucideIcon,
} from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import { useInView, useReducedMotion } from "./ui";
import { cn } from "@/lib/utils";
import { logo } from "./logos";

type Cat = { name: string; sub: string };
const cats: Cat[] = [
  { name: "Mail en agenda", sub: "Outlook, Gmail, Teams, Google Agenda" },
  { name: "Documenten", sub: "SharePoint, Google Drive, Word, Excel" },
  { name: "Boekhouding", sub: "Exact, AFAS, Moneybird, SnelStart" },
  { name: "ERP en CRM", sub: "HubSpot, Teamleader, Pipedrive" },
  { name: "Planning", sub: "Ploegen, materieel, werkbonnen" },
  { name: "Telefoon en opnames", sub: "WhatsApp, opnames, belnotities" },
  { name: "Zonder koppeling", sub: "Via een export of via de browser" },
];

// [icoon of logo, categorie-index, ring (0 binnen, 1 buiten), naam]. Hoeken worden gelijkmatig verdeeld.
type Mark = LucideIcon | string;
const raw: [Mark, number, 0 | 1, string][] = [
  [logo.outlook, 0, 0, "Outlook"], [logo.gmail, 0, 1, "Gmail"], [logo.teams, 0, 1, "Teams"], [logo.googlecalendar, 0, 1, "Google Agenda"],
  [logo.sharepoint, 1, 0, "SharePoint"], [logo.googledrive, 1, 1, "Google Drive"], [logo.word, 1, 1, "Word"], [logo.excel, 1, 1, "Excel"],
  [logo.exact, 2, 0, "Exact"], [logo.afas, 2, 1, "AFAS"], [logo.moneybird, 2, 1, "Moneybird"], [logo.snelstart, 2, 1, "SnelStart"],
  [logo.hubspot, 3, 0, "HubSpot"], [logo.teamleader, 3, 1, "Teamleader"], [logo.pipedrive, 3, 1, "Pipedrive"],
  [CalendarClock, 4, 0, "Planning"], [ClipboardList, 4, 1, "Werkbonnen"], [Ruler, 4, 1, "Werkvoorbereiding"],
  [logo.whatsapp, 5, 0, "WhatsApp"], [Mic, 5, 1, "Opnames"], [Phone, 5, 1, "Belnotities"],
  [Globe, 6, 0, "Via de browser"], [FileSpreadsheet, 6, 1, "Export"],
];
function spread(ring: 0 | 1, offset: number) {
  const list = raw.filter((t) => t[2] === ring);
  return list.map((t, i) => [t[0], t[1], ring, -90 + offset + (360 / list.length) * i, t[3]] as [Mark, number, 0 | 1, number, string]);
}
const tiles = [...spread(0, 0), ...spread(1, -14)];
const R = [26, 43]; // straal in % van de breedte

export function KoppelWeb() {
  const [ref, inView] = useInView<HTMLDivElement>(false, 0.3);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || reduced || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % cats.length), 2600);
    return () => clearInterval(t);
  }, [inView, reduced, paused]);

  return (
    <div ref={ref} className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <ul className="border-t border-border" onMouseLeave={() => setPaused(false)}>
        {cats.map((c, i) => (
          <li key={c.name} className="relative border-b border-border">
            <button
              type="button"
              onMouseEnter={() => { setActive(i); setPaused(true); }}
              onClick={() => setActive(i)}
              className="flex w-full items-baseline justify-between gap-4 py-4 pl-4 text-left"
            >
              <span className={cn("text-[16px] font-semibold transition-colors", i === active ? "text-foreground" : "text-muted-foreground")}>{c.name}</span>
              <span className={cn("text-right text-[13px] text-muted-foreground transition-opacity", i === active ? "opacity-100" : "opacity-0")}>{c.sub}</span>
            </button>
            <span className={cn("absolute inset-y-2 left-0 w-0.5 rounded bg-primary transition-opacity", i === active ? "opacity-100" : "opacity-0")} />
          </li>
        ))}
      </ul>

      <div className="relative mx-auto aspect-square w-full max-w-[520px] rounded-2xl border border-border bg-muted bg-dots">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r={R[0]} fill="none" stroke="var(--border)" strokeWidth="0.3" />
          <circle cx="50" cy="50" r={R[1]} fill="none" stroke="var(--border)" strokeWidth="0.3" strokeDasharray="1 1.5" />
          {tiles.map(([, cat, ring, deg], i) => {
            const a = (deg * Math.PI) / 180;
            const x = 50 + R[ring] * Math.cos(a);
            const y = 50 + R[ring] * Math.sin(a);
            const on = cat === active;
            return (
              <line
                key={i}
                x1="50" y1="50" x2={x} y2={y}
                stroke="var(--primary)"
                strokeWidth={on ? 0.45 : 0.25}
                className={cn("transition-opacity duration-500", on ? "flow opacity-90" : "opacity-15")}
                style={{ strokeDasharray: "1 1.4" }}
              />
            );
          })}
        </svg>
        {tiles.map(([I, cat, ring, deg, name], i) => {
          const a = (deg * Math.PI) / 180;
          const on = cat === active;
          return (
            <span
              key={i}
              title={name}
              className={cn(
                "absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border bg-background transition-all duration-500 sm:size-12",
                on ? "scale-110 border-primary text-primary shadow-float" : "border-border text-muted-foreground opacity-70",
              )}
              style={{ left: `${50 + R[ring] * Math.cos(a)}%`, top: `${50 + R[ring] * Math.sin(a)}%` }}
            >
              {typeof I === "string" ? <img src={I} alt={name} className="size-[22px] object-contain" /> : <I size={20} strokeWidth={1.5} aria-label={name} />}
            </span>
          );
        })}
        <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background shadow-float">
          {!reduced && <span className="pulse-ring absolute inset-0 rounded-full border border-primary" />}
          <img src={iconMark} alt="Hubari" className="size-11" />
        </span>
      </div>
    </div>
  );
}
