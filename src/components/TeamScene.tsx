import { useEffect, useState } from "react";
import { AtSign, Check, Image, Inbox, PhoneCall } from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import { Avatar, useInView, useReducedMotion, useTicker } from "./ui";
import { cn } from "@/lib/utils";

type Item = {
  who: "hubari" | [string, number];
  name: string;
  text: React.ReactNode;
  tag: { I: typeof Check; label: string; tone: "ok" | "primary" | "muted" };
  time: string;
};

const items: Item[] = [
  {
    who: "hubari", name: "Postbode", time: "07:42",
    text: <>zette <b>3 nieuwe aanvragen</b> klaar voor Marieke</>,
    tag: { I: Inbox, label: "Binnendienst", tone: "muted" },
  },
  {
    who: ["JV", 0], name: "Jan", time: "08:15",
    text: <>keurde de offerte voor <b>Bouwbedrijf Hendriks</b> goed</>,
    tag: { I: Check, label: "Verstuurd", tone: "ok" },
  },
  {
    who: ["MB", 1], name: "Marieke", time: "09:03",
    text: <><span className="text-primary">@Peter</span> kun jij de dakrand bij Garagebedrijf Meijer even checken?</>,
    tag: { I: AtSign, label: "Vraag", tone: "primary" },
  },
  {
    who: ["PH", 2], name: "Peter", time: "10:21",
    text: <>voegde <b>4 foto's</b> toe aan Garagebedrijf Meijer</>,
    tag: { I: Image, label: "Uitvoering", tone: "muted" },
  },
  {
    who: "hubari", name: "Opvolger", time: "11:00",
    text: <><b>2 klanten</b> nabellen, toegewezen aan Marieke</>,
    tag: { I: PhoneCall, label: "Nabellen", tone: "primary" },
  },
];

const team: [string, string, number][] = [
  ["JV", "Jan · calculatie", 0],
  ["MB", "Marieke · binnendienst", 1],
  ["PH", "Peter · uitvoering", 2],
];

export function TeamScene() {
  const [ref, inView] = useInView<HTMLDivElement>(false, 0.3);
  const reduced = useReducedMotion();
  const [loop, setLoop] = useState(0);
  const tick = useTicker(items.length + 5, 1400, inView && !reduced, loop);
  useEffect(() => {
    if (!reduced && tick >= items.length + 5) setLoop((n) => n + 1);
  }, [tick, reduced]);
  const shown = reduced ? items.length : Math.min(items.length, tick + 1);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-border bg-muted bg-dots p-4 sm:p-8">
      <div className="overflow-hidden rounded-xl border border-border bg-background shadow-float">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-[15px] font-semibold">Vandaag bij Saneringsbedrijf Voorbeeld</p>
            <p className="text-[12px] text-muted-foreground">Fictief voorbeeld</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {team.map(([i, , t]) => <Avatar key={i} initials={i} tone={t} className="ring-2 ring-background" />)}
            </div>
            <span className="hidden text-[12px] text-muted-foreground sm:inline">3 collega's</span>
          </div>
        </div>
        <ul className="h-[340px] divide-y divide-border overflow-hidden">
          {items.slice(0, shown).map((it, i) => (
            <li key={`${loop}-${i}`} className="rise flex items-start gap-3 px-5 py-4">
              {it.who === "hubari" ? (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                  <img src={iconMark} alt="" className="size-4" />
                </span>
              ) : (
                <Avatar initials={it.who[0]} tone={it.who[1]} />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-snug">
                  <span className="font-semibold">{it.name}</span> {it.text}
                </p>
                <span
                  className={cn(
                    "mt-2 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[12px]",
                    it.tag.tone === "ok" && "bg-[#e7f1ea] text-ok",
                    it.tag.tone === "primary" && "bg-accent text-primary",
                    it.tag.tone === "muted" && "bg-muted text-muted-foreground",
                  )}
                >
                  <it.tag.I size={12} strokeWidth={1.75} /> {it.tag.label}
                </span>
              </div>
              <span className="shrink-0 text-[12px] tabular-nums text-muted-foreground">{it.time}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {team.map(([i, label, t]) => (
          <span key={i} className="inline-flex items-center gap-2 rounded-full border border-border bg-background py-1 pl-1 pr-3 text-[12px]">
            <Avatar initials={i} tone={t} className="size-5 text-[9px]" /> {label}
          </span>
        ))}
      </div>
    </div>
  );
}
