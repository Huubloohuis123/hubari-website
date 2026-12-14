import { useEffect, useState } from "react";
import { ArrowUp, ChevronLeft, HardHat, Pause, Play } from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import { useInView, useReducedMotion } from "./ui";
import { cn } from "@/lib/utils";
import { logo } from "./logos";

/* ------------------------------------------------------------------ */
/* Werktekening van een technisch bedrijf: op locatie → Hubari → kantoor */
/* ------------------------------------------------------------------ */

type RoomId = "calc" | "wvb" | "inkoop" | "admin";
const rooms: { id: RoomId; name: string; who: string; x: number; y: number }[] = [
  { id: "calc", name: "Calculatie", who: "Offertemaker", x: 470, y: 70 },
  { id: "wvb", name: "Werkvoorbereiding", who: "Planner", x: 680, y: 70 },
  { id: "inkoop", name: "Inkoop", who: "Rapportlezer", x: 470, y: 250 },
  { id: "admin", name: "Administratie", who: "Finance", x: 680, y: 250 },
];
const RW = 190;
const RH = 160;

type Msg = { from: "hubari" | "u"; text: string; time: string };
type Step = { nr: string; title: string; sub: string; active: RoomId[]; flow: "none" | "in" | "out" | "both"; approve?: boolean; msgs: Msg[] };

const steps: Step[] = [
  {
    nr: "01", title: "Ochtendoverzicht", sub: "Elke ochtend één bericht.", active: [], flow: "none",
    msgs: [{ from: "hubari", text: "Goedemorgen. 3 offertes staan klaar om na te kijken. Er kwam 1 nieuwe aanvraag binnen van Garagebedrijf Meijer.", time: "07:30" }],
  },
  {
    nr: "02", title: "U geeft een opdracht", sub: "In uw eigen woorden, vanaf de bouwplaats.", active: [], flow: "in",
    msgs: [{ from: "u", text: "Maak een offerte voor Meijer. Zelfde tarieven als vorige keer.", time: "07:42" }],
  },
  {
    nr: "03", title: "Hubari verdeelt het werk", sub: "Naar de juiste afdeling.", active: ["calc", "inkoop"], flow: "out",
    msgs: [{ from: "hubari", text: "Komt goed. Calculatie en inkoop pakken het op.", time: "07:42" }],
  },
  {
    nr: "04", title: "Het kantoor werkt", sub: "Afdelingen werken samen.", active: ["calc", "inkoop", "wvb"], flow: "out",
    msgs: [{ from: "hubari", text: "Conceptofferte klaar: 4 posten, € 7.863. Bij elke regel staat de pagina uit het rapport. Eén vraag: is de dakrand bereikbaar met een hoogwerker?", time: "08:05" }],
  },
  {
    nr: "05", title: "U geeft akkoord", sub: "Eén tik, als u achter uw bureau zit.", active: ["calc"], flow: "in", approve: true,
    msgs: [{ from: "u", text: "Ja, hoogwerker erbij. Akkoord.", time: "08:31" }],
  },
  {
    nr: "06", title: "De deur uit", sub: "De opvolging staat al gepland.", active: ["admin"], flow: "out",
    msgs: [{ from: "hubari", text: "Verstuurd naar Garagebedrijf Meijer en klaargezet in Exact. Opvolging staat op maandag 21 december.", time: "08:32" }],
  },
];

const STEP_MS = 5200;

export function OfficeScene() {
  const [ref, inView] = useInView<HTMLDivElement>(false, 0.25);
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, running]);

  const s = steps[step];
  const chat = steps.slice(0, step + 1).flatMap((x) => x.msgs);

  return (
    <div ref={ref}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-stretch">
        {/* werktekening */}
        <div className="overflow-hidden rounded-2xl border border-border bg-background">
          <div className="flex items-center justify-between border-b border-border px-5 py-3 text-[13px]">
            <span className="flex items-center gap-2 font-semibold">
              <span className="size-1.5 rounded-full bg-primary" /> Eén aanvraag, stap voor stap
            </span>
            <span className="flex items-center gap-3 text-muted-foreground">
              Fictief voorbeeld
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Afspelen" : "Pauzeren"}
                className="flex size-8 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted"
              >
                {paused ? <Play size={14} strokeWidth={2} /> : <Pause size={14} strokeWidth={2} />}
              </button>
            </span>
          </div>
          <Plan s={s} reduced={reduced} />
        </div>

        {/* telefoon */}
        <Phone chat={chat} step={step} approve={!!s.approve} />
      </div>

      {/* tijdlijn */}
      <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
        {steps.map((x, i) => (
          <li key={x.nr}>
            <button type="button" onClick={() => { setStep(i); }} className="group w-full text-left">
              <span className="relative block h-0.5 overflow-hidden rounded bg-border">
                {i < step && <span className="absolute inset-0 bg-primary" />}
                {i === step && (running ? (
                  <span key={step} className="progress absolute inset-0 bg-primary" style={{ animationDuration: `${STEP_MS}ms` }} />
                ) : <span className="absolute inset-0 bg-primary" />)}
              </span>
              <span className={cn("mt-3 block text-[13px] tabular-nums", i === step ? "text-primary" : "text-muted-foreground")}>{x.nr}</span>
              <span className={cn("block text-[15px] font-semibold leading-snug", i === step ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{x.title}</span>
              <span className={cn("mt-1 block text-[13px] leading-snug text-muted-foreground transition-opacity", i === step ? "opacity-100" : "opacity-0")}>{x.sub}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Plan({ s, reduced }: { s: Step; reduced: boolean }) {
  const HUB = { x: 330, y: 230 };
  const SITE = { x: 130, y: 230 };
  const on = (id: RoomId) => s.active.includes(id);
  // gang: van Hubari naar de deur van elke kamer
  const corridor = (r: (typeof rooms)[number]) => {
    const doorX = r.x + RW / 2;
    const doorY = r.y < 200 ? r.y + RH : r.y;
    return `M${HUB.x + 40} ${HUB.y} L440 ${HUB.y} L440 240 L${doorX} 240 L${doorX} ${doorY}`;
  };
  const inFlow = s.flow === "in" || s.flow === "both";
  const outFlow = s.flow === "out" || s.flow === "both";

  return (
    <svg viewBox="0 0 900 460" className="block h-auto w-full bg-[#fcfbf9]" role="img" aria-label={`Werktekening: ${s.title}`}>
      <defs>
        <pattern id="raster" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#efece6" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="900" height="460" fill="url(#raster)" />

      {/* op locatie */}
      <g>
        <rect x="40" y="130" width="180" height="200" rx="4" fill="none" stroke="#cfcac1" strokeDasharray="6 5" />
        <text x="130" y="118" textAnchor="middle" fontSize="13" fontWeight="600" fill="#141414">Op locatie</text>
        <text x="130" y="350" textAnchor="middle" fontSize="12" fill="#5e5e5e">U, met uw telefoon</text>
        {/* steiger en hijskraan in lijnen */}
        <g stroke="#b9b3a8" strokeWidth="1.4" fill="none">
          <path d="M70 300 V180 M110 300 V180 M70 220 H110 M70 260 H110 M70 180 H110" />
          <path d="M70 220 L110 260 M70 260 L110 300" />
          <path d="M170 300 V160 M160 300 H180 M150 160 H200 M195 160 V185" />
          <path d="M170 160 L150 180" />
        </g>
        <g transform={`translate(${SITE.x + 8} 236)`}>
          <circle r="17" fill="#fff" stroke={inFlow ? "var(--primary)" : "#cfcac1"} strokeWidth="1.5" />
          <foreignObject x="-10" y="-10" width="20" height="20">
            <HardHat size={20} strokeWidth={1.5} color={inFlow ? "#c2490f" : "#8a8a8a"} />
          </foreignObject>
        </g>
      </g>

      {/* lijn locatie ↔ Hubari */}
      <path d={`M${SITE.x + 26} ${HUB.y + 6} L${HUB.x - 40} ${HUB.y}`} stroke="var(--primary)" strokeWidth="1.5" fill="none"
        className={cn("transition-opacity duration-500", inFlow ? "flow opacity-90" : "opacity-25")} strokeDasharray="4 5" />
      {!reduced && inFlow && (
        <circle r="4" fill="var(--primary)">
          <animateMotion dur="1.4s" repeatCount="indefinite" path={`M${SITE.x + 26} ${HUB.y + 6} L${HUB.x - 40} ${HUB.y}`} />
        </circle>
      )}

      {/* Hubari */}
      <g>
        <circle cx={HUB.x} cy={HUB.y} r="52" fill="none" stroke="var(--primary)" strokeOpacity="0.2" />
        {!reduced && s.flow !== "none" && <circle cx={HUB.x} cy={HUB.y} r="38" fill="none" stroke="var(--primary)" className="pulse-ring" />}
        <circle cx={HUB.x} cy={HUB.y} r="38" fill="#fff" stroke="var(--primary)" strokeWidth="1.5" />
        <image href={iconMark} x={HUB.x - 22} y={HUB.y - 22} width="44" height="44" />
        <text x={HUB.x} y={HUB.y + 72} textAnchor="middle" fontSize="13" fontWeight="600" fill="#141414">Hubari</text>
        <text x={HUB.x} y={HUB.y + 88} textAnchor="middle" fontSize="12" fill="#5e5e5e">kent uw hele bedrijf</text>
      </g>

      {/* kantoorgebouw */}
      <g>
        <rect x="450" y="50" width="440" height="380" rx="3" fill="#fff" stroke="#141414" strokeWidth="2" />
        <text x="670" y="36" textAnchor="middle" fontSize="13" fontWeight="600" fill="#141414">Het kantoor</text>
        {/* maatlijn */}
        <g stroke="#b9b3a8" strokeWidth="1" fontSize="10" fill="#8a8a8a">
          <path d="M450 444 H890 M450 439 V449 M890 439 V449" />
          <text x="670" y="458" textAnchor="middle" stroke="none">vier afdelingen, één werkplek</text>
        </g>
        {/* deur */}
        <path d="M450 214 V254" stroke="#fff" strokeWidth="4" />
        <path d="M450 214 A40 40 0 0 1 488 252" fill="none" stroke="#cfcac1" strokeDasharray="3 3" />
      </g>

      {/* gangen */}
      {rooms.map((r) => (
        <path key={`c-${r.id}`} d={corridor(r)} fill="none" stroke="var(--primary)" strokeWidth="1.5"
          className={cn("transition-opacity duration-500", outFlow && on(r.id) ? "flow opacity-90" : "opacity-15")} strokeDasharray="4 5" />
      ))}
      {!reduced && outFlow && rooms.filter((r) => on(r.id)).map((r, i) => (
        <circle key={`d-${r.id}-${s.nr}`} r="4" fill="var(--primary)">
          <animateMotion dur="1.8s" begin={`${i * 0.3}s`} repeatCount="indefinite" path={corridor(r)} />
        </circle>
      ))}

      {/* kamers */}
      {rooms.map((r) => {
        const a = on(r.id);
        return (
          <g key={r.id} style={{ transition: "all .4s" }}>
            <rect x={r.x} y={r.y} width={RW} height={RH} fill={a ? "#fbeee7" : "#fff"} stroke={a ? "#c2490f" : "#141414"} strokeWidth={a ? 1.8 : 1.2} style={{ transition: "fill .4s, stroke .4s" }} />
            {/* bureau met twee schermen en stoel */}
            <g transform={`translate(${r.x + 40} ${r.y + 36})`} stroke={a ? "#c2490f" : "#9a958c"} strokeWidth="1.3" fill="none" style={{ transition: "stroke .4s" }}>
              <rect x="0" y="22" width="110" height="34" rx="2" fill="#fff" />
              <rect x="14" y="8" width="34" height="16" rx="1.5" fill={a ? "#c2490f" : "#fff"} fillOpacity={a ? 0.15 : 1} />
              <rect x="62" y="8" width="34" height="16" rx="1.5" fill={a ? "#c2490f" : "#fff"} fillOpacity={a ? 0.15 : 1} />
              <circle cx="55" cy="72" r="10" fill="#fff" />
            </g>
            <text x={r.x + 14} y={r.y + RH - 30} fontSize="13" fontWeight="600" fill="#141414">{r.name}</text>
            <text x={r.x + 14} y={r.y + RH - 14} fontSize="11.5" fill={a ? "#a13c0b" : "#8a8a8a"}>{a ? `${r.who} werkt…` : r.who}</text>
            <circle cx={r.x + RW - 16} cy={r.y + 16} r="4" fill={a ? "#c2490f" : "#d9d5ce"}>
              {a && !reduced && <animate attributeName="opacity" values="1;.3;1" dur="1.2s" repeatCount="indefinite" />}
            </circle>
          </g>
        );
      })}

      {/* Exact-badge bij administratie in de laatste stap */}
      {s.active.includes("admin") && (
        <g className="rise">
          <rect x="752" y="262" width="118" height="28" rx="14" fill="#fff" stroke="#e8e6e1" />
          <image href={logo.exact} x="762" y="268" width="16" height="16" />
          <text x="784" y="281" fontSize="12" fill="#141414">Exact bijgewerkt</text>
        </g>
      )}
    </svg>
  );
}

function Phone({ chat, step, approve }: { chat: Msg[]; step: number; approve: boolean }) {
  const shown = chat.slice(-4);
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[40px] border border-[#d9d6cf] bg-[#f1efea] p-2.5 shadow-product">
      <div className="flex h-full min-h-[460px] flex-col overflow-hidden rounded-[32px] border border-border bg-background">
        <div className="flex items-center justify-between px-6 pt-3 text-[12px] font-semibold">
          <span>07:30</span>
          <span className="h-5 w-20 rounded-full bg-[#ece9e3]" />
          <span className="w-8" />
        </div>
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <ChevronLeft size={18} className="text-primary" />
          <span className="flex size-8 items-center justify-center rounded-full border border-border">
            <img src={iconMark} alt="" className="size-5" />
          </span>
          <span>
            <span className="block text-[14px] font-semibold leading-tight">Hubari</span>
            <span className="block text-[11px] text-ok">online</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 px-3 py-3">
          <span className="mx-auto mb-1 rounded-full border border-border px-3 py-0.5 text-[11px] text-muted-foreground">Vandaag</span>
          {shown.map((m, i) => (
            <div key={m.time + m.text} className={cn("rise max-w-[86%] rounded-2xl px-3 py-2 text-[13px] leading-snug", m.from === "u" ? "self-end bg-accent" : "self-start border border-border bg-background")}>
              {m.text}
              <span className="mt-1 block text-right text-[10px] tabular-nums text-muted-foreground">{m.time}</span>
            </div>
          ))}
          {approve && (
            <div className="rise flex gap-2 self-end">
              <span className="rounded-full bg-primary px-3 py-1 text-[12px] font-semibold text-white">✓ Goedgekeurd</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border p-3">
          <span className="flex-1 rounded-full border border-border px-4 py-2 text-[13px] text-muted-foreground">Geef een opdracht…</span>
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-white">
            <ArrowUp size={16} strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}
