import iconMark from "@/assets/icon-512.png";
import { useReducedMotion } from "./ui";
import { cn } from "@/lib/utils";

const inputs = ["Mail", "WhatsApp", "Rapporten", "Opnames"];
const outputs = ["Conceptofferte", "Verslag", "Nabellen", "Factuur"];
const ys = [72, 152, 232, 312];
const CX = 320;
const CY = 210;

/** active: 0 = koppelen (links licht op), 1 = voorbereiden (rechts), 2 = u beslist (akkoord). */
export function Diagram({ active = -1 }: { active?: number }) {
  const reduced = useReducedMotion();
  const inPaths = ys.map((y) => `M136 ${y + 18} C 220 ${y + 18}, 220 ${CY}, ${CX - 56} ${CY}`);
  const outPaths = ys.map((y) => `M${CX + 56} ${CY} C 420 ${CY}, 420 ${y + 18}, 496 ${y + 18}`);
  const on = (part: number) => active === -1 || active === part;

  return (
    <div className="bg-dots overflow-hidden rounded-xl border border-border bg-muted">
      <svg viewBox="0 0 640 440" className="block h-auto w-full" role="img" aria-label="Schema: mail, WhatsApp, rapporten en opnames lopen via Hubari naar conceptofferte, verslag, nabellen en factuur, die wachten op uw akkoord.">
        <g fill="none" stroke="var(--primary)" strokeWidth="1.2">
          {inPaths.map((d, i) => (
            <path key={`i${i}`} id={`dp-${i}`} d={d} className={cn("transition-opacity duration-500", on(0) ? "flow opacity-80" : "opacity-20")} />
          ))}
          {outPaths.map((d, i) => (
            <path key={`o${i}`} id={`dp-${i + 4}`} d={d} className={cn("transition-opacity duration-500", on(1) ? "flow opacity-80" : "opacity-20")} />
          ))}
          <path d={`M${CX} ${CY + 64} L${CX} 352`} strokeDasharray="3 3" className={cn("transition-opacity duration-500", on(2) ? "opacity-90" : "opacity-25")} />
        </g>
        {!reduced &&
          [...inPaths, ...outPaths].map((_, i) => {
            const visible = i < 4 ? on(0) : on(1);
            return (
              <circle key={i} r="3" fill="var(--primary)" className="transition-opacity duration-500" opacity={visible ? 1 : 0}>
                <animateMotion dur={`${2.6 + (i % 4) * 0.45}s`} begin={`${(i * 0.37) % 2}s`} repeatCount="indefinite">
                  <mpath href={`#dp-${i}`} />
                </animateMotion>
              </circle>
            );
          })}
        <circle cx={CX} cy={CY} r="64" fill="none" stroke="var(--primary)" strokeOpacity="0.25" />
        {!reduced && active === 1 && <circle cx={CX} cy={CY} r="48" fill="none" stroke="var(--primary)" className="pulse-ring" />}
        <circle cx={CX} cy={CY} r="48" fill="var(--background)" stroke="var(--primary)" />
        <image href={iconMark} x={CX - 26} y={CY - 26} width="52" height="52" />
        {inputs.map((t, i) => (
          <Box key={t} x={24} y={ys[i]} w={112} label={t} lit={active === 0} />
        ))}
        {outputs.map((t, i) => (
          <Box key={t} x={496} y={ys[i]} w={128} label={t} lit={active === 1} />
        ))}
        <g className="transition-opacity duration-500" opacity={on(2) ? 1 : 0.5}>
          <rect x={CX - 88} y={352} width={176} height={36} rx={6} fill="var(--accent)" stroke="var(--primary)" strokeOpacity={active === 2 ? 1 : 0.35} />
          <text x={CX} y={375} textAnchor="middle" fontSize="14" fill="var(--primary)" fontWeight="600">
            {active === 2 ? "✓ Goedgekeurd door u" : "Wacht op uw akkoord"}
          </text>
        </g>
      </svg>
    </div>
  );
}

function Box({ x, y, w, label, lit }: { x: number; y: number; w: number; label: string; lit?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={36} rx={6} fill="var(--background)" stroke={lit ? "var(--primary)" : "var(--border)"} style={{ transition: "stroke .4s" }} />
      <text x={x + w / 2} y={y + 23} textAnchor="middle" fontSize="14" fill="var(--foreground)">
        {label}
      </text>
    </g>
  );
}
