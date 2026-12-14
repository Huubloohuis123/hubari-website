import { useEffect, useState } from "react";
import {
  Calendar,
  CalendarClock,
  ClipboardList,
  Database,
  FileSpreadsheet,
  FileText,
  Folder,
  Globe,
  Mail,
  MessageCircle,
  Mic,
  Phone,
  Receipt,
  Users,
  Wallet,
  Ruler,
  type LucideIcon,
} from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import { useInView, useReducedMotion } from "./ui";
import { cn } from "@/lib/utils";

type Cat = { name: string; sub: string };
const cats: Cat[] = [
  { name: "Mail en agenda", sub: "Outlook, Gmail, Teams" },
  { name: "Documenten", sub: "Rapporten, bestekken, tekeningen, Excel" },
  { name: "Boekhouding", sub: "Exact, AFAS, Twinfield en andere" },
  { name: "ERP en CRM", sub: "Orders, klanten, projecten" },
  { name: "Planning", sub: "Ploegen, materieel, werkbonnen" },
  { name: "Telefoon en opnames", sub: "Gesprekken, WhatsApp, belnotities" },
  { name: "Zonder koppeling", sub: "Via een export of via de browser" },
];

// [icoon, categorie-index, ring (0 binnen, 1 buiten), hoek in graden]
const tiles: [LucideIcon, number, 0 | 1, number][] = [
  [Mail, 0, 0, -90], [Calendar, 0, 1, -110],
  [FileText, 1, 0, -30], [Folder, 1, 1, -60], [FileSpreadsheet, 1, 1, -20], [Ruler, 1, 1, 15],
  [Receipt, 2, 0, 30], [Wallet, 2, 1, 50],
  [Database, 3, 0, 90], [Users, 3, 1, 80], [ClipboardList, 3, 1, 115],
  [CalendarClock, 4, 0, 150], [Calendar, 4, 1, 150],
  [Mic, 5, 0, 210], [Phone, 5, 1, 185], [MessageCircle, 5, 1, 220],
  [Globe, 6, 1, 250],
];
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
        {tiles.map(([I, cat, ring, deg], i) => {
          const a = (deg * Math.PI) / 180;
          const on = cat === active;
          return (
            <span
              key={i}
              className={cn(
                "absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border bg-background transition-all duration-500 sm:size-12",
                on ? "scale-110 border-primary text-primary shadow-float" : "border-border text-muted-foreground",
              )}
              style={{ left: `${50 + R[ring] * Math.cos(a)}%`, top: `${50 + R[ring] * Math.sin(a)}%` }}
            >
              <I size={20} strokeWidth={1.5} />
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
