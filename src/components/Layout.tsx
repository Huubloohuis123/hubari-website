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

export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="border-t border-border">
      <Container className="py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <img src={logo} alt="Hubari" width={57} height={24} className="h-6 w-auto" />
            <p className="mt-4 max-w-[320px] text-sm leading-relaxed text-muted-foreground">
              AI-medewerkers voor technische bedrijven. Gekoppeld aan uw software, en u keurt alles goed.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-2 text-sm">
            <a href={base + "#hoe-het-werkt"} className="text-muted-foreground hover:text-foreground">Hoe het werkt</a>
            <a href="tel:+31623647871" className="text-muted-foreground hover:text-foreground">+31 6 23 64 78 71</a>
            <a href={base + "#veiligheid"} className="text-muted-foreground hover:text-foreground">Veiligheid</a>
            <a href="mailto:h.loohuis@hubari.nl" className="text-muted-foreground hover:text-foreground">h.loohuis@hubari.nl</a>
            <a href="/kennismaking/" className="text-muted-foreground hover:text-foreground">Kennismaking plannen</a>
            <span className="text-muted-foreground">Oldenzaal</span>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-[13px] text-muted-foreground md:flex-row md:justify-between">
          <span>© 2026 Hubari</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privacy/" className="hover:text-foreground">Privacyverklaring</a>
            <span>Deze site gebruikt geen cookies.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
