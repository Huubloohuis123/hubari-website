import logo from "@/assets/hubari-logo.png";
import { ButtonLink, Container } from "./ui";

const nav = [
  ["Hoe het werkt", "#hoe-het-werkt"],
  ["AI-medewerkers", "#medewerkers"],
  ["Koppelingen", "#koppelingen"],
  ["Veiligheid", "#veiligheid"],
  ["Branches", "#branches"],
] as const;

/** base = "" op de voorpagina, "/" op andere pagina's (zodat #ankers naar de voorpagina gaan). */
export function Header({ base = "" }: { base?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href={base ? "/" : "#top"} aria-label="Hubari, naar de voorpagina">
          <img src={logo} alt="Hubari" width={76} height={32} className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hoofdmenu">
          {nav.map(([l, h]) => (
            <a key={h} href={base + h} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <ButtonLink href="/kennismaking/" className="h-9 px-3 text-[13px] sm:h-11 sm:px-5 sm:text-[15px]">
          <span className="sm:hidden">Kennismaking</span>
          <span className="hidden sm:inline">Plan een kennismaking</span>
        </ButtonLink>
      </Container>
    </header>
  );
}

const cols: [string, [string, string][]][] = [
  ["Wat Hubari doet", [
    ["Zo werkt het", "#hoe-het-werkt"],
    ["AI-medewerkers", "#medewerkers"],
    ["Gesprekken en opnames", "#opnames"],
    ["Koppelingen", "#koppelingen"],
    ["Veiligheid", "#veiligheid"],
    ["Uw vaste AI-partner", "#partner"],
  ]],
  ["Branches", [
    ["Asbestsanering en sloop", "#branche-asbest"],
    ["Metaal en machinebouw", "#branche-metaal"],
    ["Gevelbouw", "#branche-gevelbouw"],
    ["Grond-, weg- en waterbouw", "#branche-gww"],
  ]],
  ["Hubari", [
    ["Waarom Hubari", "#waarom"],
    ["Zo begint u", "#aanpak"],
    ["Veelgestelde vragen", "#vragen"],
    ["Kennismaking plannen", "/kennismaking/"],
  ]],
];

export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="border-t border-border">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <img src={logo} alt="Hubari" width={57} height={24} className="h-6 w-auto" />
            <p className="mt-4 max-w-[280px] text-sm leading-relaxed text-muted-foreground">
              De digitale binnendienst voor technische bedrijven. Opgericht door een werktuigbouwkundig ingenieur.
            </p>
            <div className="mt-5 space-y-1.5 text-sm">
              <a href="tel:+31623647871" className="block text-foreground hover:text-primary">+31 6 23 64 78 71</a>
              <a href="mailto:h.loohuis@hubari.nl" className="block text-foreground hover:text-primary">h.loohuis@hubari.nl</a>
              <span className="block text-muted-foreground">Oldenzaal</span>
            </div>
          </div>
          {cols.map(([title, links]) => (
            <div key={title}>
              <p className="text-[13px] text-muted-foreground">{title}</p>
              <ul className="mt-4 space-y-3">
                {links.map(([l, h]) => (
                  <li key={h}><a href={h.startsWith("/") ? h : base + h} className="text-[15px] text-foreground hover:text-primary">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[13px] text-muted-foreground md:flex-row md:justify-between">
          <span>© 2026 Hubari · Oldenzaal</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privacy/" className="hover:text-foreground">Privacyverklaring</a>
            <span>Deze site gebruikt geen cookies.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
