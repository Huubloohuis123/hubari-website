import { useState } from "react";
import {
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  RefreshCw,
  UserRound,
  Calculator,
  Check,
  FileText,
  Footprints,
  Handshake,
  HeartHandshake,
  Languages,
  Mail,
  MapPin,
  Phone,
  Receipt,
  ScanSearch,
} from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import overzicht from "@/assets/overzicht.png";
import { BrowserFrame, ButtonLink, Container, Eyebrow, H2, Lead, Pill, Reveal, Section, icon } from "@/components/ui";
import { Header, Footer } from "@/components/Layout";
import { LiveScene } from "@/components/LiveScene";
import { PlaudScene } from "@/components/PlaudScene";
import { KoppelWeb } from "@/components/KoppelWeb";
import { TeamScene } from "@/components/TeamScene";
import { cn } from "@/lib/utils";

import { MAILTO } from "@/config";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Service />
        <Live />
        <Aanbod />
        <Herkent />
        <Why />
        <Start />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="overflow-hidden pb-16 pt-12 md:pb-24 md:pt-28">
      <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Reveal>
          <Pill className="h-8 text-sm">Service op maat · geen losse tool</Pill>
          <h1 className="mt-6 text-[42px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[64px]">
            De digitale <span className="highlight">binnendienst</span> voor technische bedrijven
          </h1>
          <p className="mt-6 max-w-[600px] text-lg leading-[1.6] text-muted-foreground">
            Hubari Engineering leert eerst uw bedrijf kennen. Daarna koppelen we de software die u al heeft en zorgen we dat het papierwerk klaarstaat: offertes, verslagen en opvolging. U kijkt het na en beslist.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#contact">Plan een kennismaking</ButtonLink>
            <ButtonLink href="#hoe-het-werkt" variant="secondary">Zie het werken</ButtonLink>
          </div>
        </Reveal>
        <Reveal className="relative lg:-mr-40">
          <BrowserFrame src={overzicht} alt="Overzichtsscherm van de Hubari-app" priority caption={null} />
          <QuoteCard />
        </Reveal>
      </Container>
    </section>
  );
}

const quoteLines = [
  ["Golfplaten dak verwijderen, 186 m²", "€ 3.720", "rapport p. 4"],
  ["Vloerzeil met asbesthoudende rug, 42 m²", "€ 1.890", "rapport p. 7"],
  ["Eindcontrole laboratorium", "€ 1.200", "uw tarieven"],
] as const;

function QuoteCard() {
  return (
    <div className="relative mt-6 w-full rounded-xl border border-border bg-background p-5 shadow-product sm:absolute sm:-bottom-10 sm:-left-10 sm:mt-0 sm:w-[380px]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold">Conceptofferte · Bouwbedrijf Hendriks</p>
        <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-primary">Wacht op akkoord</span>
      </div>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {quoteLines.map(([t, a, s]) => (
          <li key={t} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 py-3">
            <span className="text-sm">{t}</span>
            <span className="text-sm font-semibold">{a}</span>
            <span className="mt-1 w-fit rounded border border-border px-1.5 text-xs text-muted-foreground">{s}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">3 bronnen · fictief voorbeeld</span>
        <span className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground">Goedkeuren</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Service, geen tool: hetzelfde verhaal als aan de telefoon            */
/* ------------------------------------------------------------------ */

const service = [
  [Footprints, "Eerst uw bedrijf leren kennen", "We kijken mee hoe het werk nu loopt, van A tot Z. Pas daarna praten we over automatiseren."],
  [ScanSearch, "Alleen als het tijd bespaart", "Zien we iets wat u echt tijd scheelt, dan stellen we een oplossing op maat voor. Zo niet, dan zeggen we dat ook."],
  [Handshake, "En daarna blijven we erbij", "Wij bouwen het, houden het bij en passen het aan. U heeft één vast aanspreekpunt."],
] as const;

function Service() {
  return (
    <Section id="service" alt>
      <Reveal>
        <Eyebrow>Een service, geen tool</Eyebrow>
        <H2>Niemand zit te wachten op de zoveelste <span className="whitespace-nowrap">AI-tool.</span> Of wel?</H2>
        <Lead>Een tool die maar de helft oplost en waar u zelf in moet duiken, kost u alleen maar meer tijd. Daarom verkopen wij geen losse tool. Wij nemen het uitzoekwerk over.</Lead>
      </Reveal>
      <ul className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-3 md:gap-12">
        {service.map(([I, t, d]) => (
          <li key={t}>
            <Reveal>
              <I {...icon} className="text-primary" />
              <h3 className="mt-5 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[17px] leading-[1.6] text-muted-foreground">{d}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Live() {
  return (
    <Section id="hoe-het-werkt">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <Eyebrow>Hoe het werkt</Eyebrow>
          <H2>Er komt iets binnen. Hubari zet het klaar.</H2>
        </div>
        <p className="max-w-[440px] text-lg leading-[1.6] text-muted-foreground">
          Een aanvraag in de mail, een gesprek dat u onderweg opnam, een offerte zonder reactie: Hubari begint vanzelf, zoekt alles op in uw eigen software en legt alleen de keuzes aan u voor.
        </p>
      </Reveal>
      <Reveal>
        <LiveScene />
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Wat u krijgt: het concrete aanbod, met de live animaties          */
/* ------------------------------------------------------------------ */

const onderdelen = [
  ["1", "AI-medewerkers", "Elk voor één klus", "#medewerkers"],
  ["2", "Gekoppeld aan uw software", "Niets verhuizen", "#koppelingen"],
  ["3", "Eén omgeving voor uw team", "Alles klaar om goed te keuren", "#omgeving"],
  ["4", "Een vaste technische partner", "Wij blijven", "#partner"],
] as const;

const employees = [
  [Mail, "Postbode", "Leest mail en WhatsApp en zet elk bericht bij de juiste klant."],
  [FileText, "Rapportlezer", "Leest rapporten en bestekken en haalt elke bron eruit, met de pagina erbij."],
  [Calculator, "Offertemaker", "Rekent met uw eigen tarieven een conceptofferte uit."],
  [Phone, "Opvolger", "Houdt bij welke klant nog niet reageerde en zegt wie u kunt nabellen."],
  [Receipt, "Finance", "Zet betalingen en klantgegevens klaar voor boekhouding en CRM."],
] as const;

const partner = [
  [UserRound, "Eén vast aanspreekpunt", "Geen helpdesk, maar iemand die uw bedrijf kent."],
  [RefreshCw, "Altijd de nieuwste AI", "AI verandert snel. Komt er iets beters bij dat bij uw werk past, dan zetten wij het voor u in."],
  [GraduationCap, "Uw team leert mee", "Uitleg op de werkvloer, in gewone taal."],
  [ShieldCheck, "Veilig AI-gebruik", "Gebruiken uw mensen zelf al ChatGPT? Wij leggen uit welke bedrijfsgegevens ze er wel en niet in mogen zetten."],
] as const;

function Deel({ id, nr, titel, children, intro }: { id: string; nr: string; titel: string; intro: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24 border-t border-border pt-16 md:pt-20">
      <Reveal className="mb-10 grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-sm font-semibold text-primary">
            <span className="flex size-7 items-center justify-center rounded-full border border-primary text-[13px]">{nr}</span>
            Onderdeel {nr} van 4
          </p>
          <h3 className="mt-4 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[34px]">{titel}</h3>
        </div>
        <p className="max-w-[560px] text-lg leading-[1.6] text-muted-foreground">{intro}</p>
      </Reveal>
      {children}
    </div>
  );
}

function Aanbod() {
  return (
    <Section id="aanbod" alt>
      <Reveal>
        <Eyebrow>Wat u krijgt</Eyebrow>
        <H2>Uw eigen digitale binnendienst</H2>
        <Lead>Vier onderdelen die wij voor u inrichten en bijhouden, op de manier waarop uw bedrijf werkt. U begint met één klus en breidt uit wanneer u wilt.</Lead>
      </Reveal>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {onderdelen.map(([nr, t, d, h]) => (
          <a key={nr} href={h} className="group flex items-center gap-4 rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary text-sm font-semibold text-primary">{nr}</span>
            <span>
              <span className="block font-semibold">{t}</span>
              <span className="block text-[14px] text-muted-foreground">{d}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-20 space-y-20">
        <Deel id="medewerkers" nr="1" titel="AI-medewerkers, elk voor één klus" intro="Eenmaal ingericht werken ze vanzelf: u hoeft geen opdrachten te typen. U ziet wat ze klaarzetten en beslist zelf.">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {employees.map(([I, n, d]) => (
              <Reveal key={n} className="rounded-xl border border-border bg-background p-5">
                <I {...icon} className="text-primary" />
                <p className="mt-4 font-semibold">{n}</p>
                <p className="mt-1 text-sm leading-[1.55] text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <p className="text-[22px] font-semibold tracking-[-0.01em]">Klaar voordat u achter uw bureau zit</p>
              <p className="max-w-[560px] text-[16px] leading-[1.6] text-muted-foreground">
                Neem het gesprek op waar u ook bent: in de auto, op de bouwplaats of achter uw bureau. Zodra u stopt, staan het verslag, de taken en de conceptmail klaar.
              </p>
            </div>
            <PlaudScene />
            <p className="mt-3 text-[13px] text-muted-foreground">Fictief voorbeeld. Vraag altijd toestemming voordat u een gesprek opneemt.</p>
          </Reveal>
        </Deel>

        <Deel id="koppelingen" nr="2" titel="Gekoppeld aan de software die u al heeft" intro="U hoeft niets te verhuizen. Hubari koppelt wat er al is. Heeft een programma geen koppeling, dan werken we via een export of via de browser.">
          <KoppelWeb />
          <p className="mt-6 text-[13px] text-muted-foreground">Merken en logo's zijn van hun eigenaars. Een logo betekent dat Hubari met dat pakket kan werken, niet dat wij partner zijn. Koppelingen richten we per klant in.</p>
        </Deel>

        <Deel id="omgeving" nr="3" titel="Eén omgeving voor uw hele team" intro="Alles wat klaarstaat, op één plek. Iedere collega ziet wat er voor hem klaarstaat en stuurt een klus met één klik door.">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <Reveal>
              <ul className="space-y-3">
                {["Alles klaar om goed te keuren, met de bron erbij", "Een eigen klaarzet-lijst per collega", "Vragen stellen en doorsturen in de klus zelf", "Rechten per rol: calculatie, binnendienst, uitvoering"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[16px]">
                    <Check {...icon} className="shrink-0 text-primary" /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-muted-foreground">Samenwerken met rechten per collega is in ontwikkeling.</p>
              <div className="mt-8 rounded-xl border border-border bg-background p-6">
                <p className="font-semibold">Uw eigen omgeving, stap voor stap</p>
                <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">
                  Heeft u een idee? Vertel het ons. We kijken gericht wat er mogelijk is en bouwen het erbij. Kan iets nog niet, dan zeggen we dat eerlijk.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <TeamScene />
            </Reveal>
          </div>
        </Deel>

        <Deel id="partner" nr="4" titel="Uw vaste technische partner" intro="Wij zetten niet iets neer om daarna weg te lopen. U heeft één vast aanspreekpunt, uw team leert werken met Hubari en AI, en u gaat mee met de nieuwste AI die bij uw werk past.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partner.map(([I, t, d]) => (
              <Reveal key={t} className="rounded-xl border border-border bg-background p-5">
                <I {...icon} className="text-primary" />
                <p className="mt-4 font-semibold">{t}</p>
                <p className="mt-1 text-[15px] leading-[1.55] text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </ul>
        </Deel>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Herkent u dit? Problemen en branches samen                         */
/* ------------------------------------------------------------------ */

const problems = [
  ["Een offerte maken uit een rapport, bestek of tekening kost uren.", "Hubari leest het document en zet de offerte klaar, met bij elke regel de bron."],
  ["Wat in de offerte staat, tikken we na de opdracht nog een keer over in de boekhouding.", "Hubari zet de offerte door naar uw boekhouding. Eén keer invoeren is genoeg."],
  ["Urenbriefjes en werkbonnen worden met de hand overgetypt in Excel.", "Hubari leest briefjes, foto's en werkbonnen en zet de uren klaar voor de nacalculatie."],
  ["Na een bouwvergadering zit ik nog een half uur te tikken.", "Hubari maakt van de opname een verslag, taken en een conceptmail."],
  ["Inkooporders en bevestigingen komen als pdf in de mail. Iemand zet ze er met de hand bij.", "Hubari leest de pdf, koppelt hem aan de juiste order en meldt wat afwijkt."],
  ["Offertes die we versturen, worden niet nagebeld.", "Hubari houdt bij wie nog niet reageerde en zet de nabelmail klaar."],
] as const;

const branches = [
  { name: "Asbestsanering en sloop", from: "Inventarisatierapport", to: "Conceptofferte met bronnen" },
  { name: "Metaal en machinebouw", from: "Tekening of aanvraag", to: "Calculatie en werkvoorbereiding" },
  { name: "Gevelbouw", from: "Bestek", to: "Calculatie" },
  { name: "Grond-, weg- en waterbouw", from: "Aanbestedingsstukken", to: "Inschrijving" },
];

function Herkent() {
  const [tab, setTab] = useState(0);
  const b = branches[tab];
  return (
    <Section id="branches">
      <Reveal>
        <Eyebrow>Herkent u dit?</Eyebrow>
        <H2>Het ERP staat er. Alles eromheen niet.</H2>
        <Lead>Het werk zit niet ín uw software, maar ertussen. Hubari vervangt geen software: het koppelt wat er al is en neemt het overtypen over.</Lead>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {problems.map(([q, a]) => (
          <Reveal key={q} className="flex h-full flex-col justify-between rounded-xl border border-border bg-background p-6">
            <p className="text-[16px] font-semibold leading-[1.5]"><span aria-hidden className="mr-1 text-primary">“</span>{q}</p>
            <p className="mt-5 border-t border-dashed border-border pt-4 text-[15px] leading-[1.55] text-muted-foreground">
              <span className="font-semibold text-primary">Hubari</span> {a.replace(/^Hubari /, "")}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 rounded-2xl border border-border bg-muted p-6 md:p-10">
        <p className="text-[22px] font-semibold tracking-[-0.01em]">Per branche, in de taal van uw vak</p>
        <div role="tablist" aria-label="Branches" className="no-scrollbar mt-6 flex gap-2 overflow-x-auto border-b border-border">
          {branches.map((x, i) => (
            <button
              key={x.name}
              role="tab"
              type="button"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={cn(
                "-mb-px shrink-0 border-b-2 px-1 pb-3 pr-6 text-left text-[15px] font-semibold transition-colors",
                tab === i ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div key={tab} className="rise mt-8 grid grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] lg:max-w-[760px]">
          <div className="flex items-center gap-3 rounded-lg border border-border bg-background p-3 shadow-sm">
            <FileText {...icon} className="shrink-0 text-muted-foreground" />
            <span className="text-[14px] font-semibold leading-tight">{b.from}</span>
          </div>
          <div className="relative flex items-center justify-center">
            <svg viewBox="0 0 88 10" className="absolute inset-x-0 top-1/2 h-2 w-full -translate-y-1/2" preserveAspectRatio="none" aria-hidden>
              <line x1="0" y1="5" x2="88" y2="5" stroke="var(--primary)" strokeWidth="1.2" className="flow" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="relative flex size-11 items-center justify-center rounded-full border border-primary bg-background">
              <img src={iconMark} alt="" className="size-6" />
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-primary/40 bg-accent p-3">
            <ArrowRight {...icon} className="shrink-0 text-primary" />
            <span className="text-[14px] font-semibold leading-tight">{b.to}</span>
          </div>
        </div>
        <p className="mt-6 text-[13px] text-muted-foreground">Uw branche staat er niet bij? Het werk tussen de programma's lijkt overal op elkaar.</p>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Waarom Hubari, met veiligheid                                     */
/* ------------------------------------------------------------------ */

const reasons = [
  [Languages, "Wij spreken uw taal.", "Tekening, bestek, calculatie, werkvoorbereiding: Hubari Engineering is opgericht door een werktuigbouwkundig ingenieur (ir.). U hoeft uw werk niet uit te leggen."],
  [HeartHandshake, "Mensenwerk blijft mensenwerk.", "Wij halen het typwerk weg, niet uw mensen. Zij houden tijd over voor de klant, de klus en het vak."],
  [ScanSearch, "Controleerbaar tot op de pagina.", "Bij elk getal staat waar het vandaan komt. Er gaat niets de deur uit zonder uw akkoord, en elke actie staat in een logboek."],
  [ShieldCheck, "U beslist waar uw gegevens heen gaan.", "Zakelijke AI die niet traint op uw gegevens. Wilt u meer: een Europese route, of Hubari bij u in huis."],
] as const;

function Why() {
  return (
    <Section id="waarom" alt>
      <Reveal>
        <Eyebrow>Waarom Hubari Engineering</Eyebrow>
        <H2>Gebouwd door een ingenieur, niet door een softwareverkoper</H2>
      </Reveal>
      <div className="mt-12 grid border-t border-border sm:grid-cols-2">
        {reasons.map(([I, t, d], i) => (
          <Reveal key={t} className={cn("border-b border-border py-9 sm:px-10", i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0")}>
            <div id={i === 3 ? "veiligheid" : undefined} className="scroll-mt-24">
              <I {...icon} className="text-primary" />
              <h3 className="mt-5 text-lg font-semibold">{t}</h3>
              <p className="mt-2 max-w-[560px] text-[17px] leading-[1.6] text-muted-foreground">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Zo begint u                                                       */
/* ------------------------------------------------------------------ */

const startSteps = [
  ["Kennismaking", "Een kop koffie bij u op de zaak. U bent maximaal een uurtje kwijt.", "Gratis"],
  ["Blauwdruk", "Wij doen het uitzoekwerk. U krijgt een tekening van hoe uw informatie loopt en waar tijdwinst zit.", "Gratis"],
  ["Eerste AI-medewerker", "We bouwen de oplossing voor één klus, op uw eigen werk.", "Vaste prijs vooraf"],
  ["Daarna", "Wij blijven uw vaste technische partner. De volgende klus kiezen we samen.", "Per maand"],
] as const;

function Start() {
  return (
    <Section id="aanpak">
      <Reveal>
        <Eyebrow>Zo begint u</Eyebrow>
        <H2>Klein beginnen, met één klus</H2>
      </Reveal>
      <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <div aria-hidden className="absolute left-5 right-[25%] top-5 hidden border-t border-dashed border-primary/50 lg:block" />
        {startSteps.map(([t, d, l], i) => (
          <li key={t} className="relative">
            <span className="relative flex size-10 items-center justify-center rounded-full border border-primary bg-background text-sm font-semibold text-primary">{i + 1}</span>
            <h3 className="mt-6 text-lg font-semibold">{t}</h3>
            <p className="mt-2 max-w-[320px] text-[17px] leading-[1.6] text-muted-foreground">{d}</p>
            <span className="mt-4 inline-flex rounded-full bg-accent px-3 py-1 text-sm font-semibold text-primary">{l}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-accent py-16 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <Reveal>
          <H2>Waar gaat bij u op kantoor tijd heen die eigenlijk zonde is?</H2>
          <Lead className="text-foreground/75">We komen langs voor een kop koffie en maken daarna gratis een blauwdruk van uw bedrijf. Geheel vrijblijvend: u beslist zelf of u er iets mee doet.</Lead>
        </Reveal>
        <Reveal className="rounded-xl border border-border bg-background p-8">
          <ul className="space-y-4">
            <li><a href="tel:+31623647871" className="flex items-center gap-3 text-lg hover:text-primary"><Phone {...icon} className="text-muted-foreground" /> +31 6 23 64 78 71</a></li>
            <li><a href="mailto:h.loohuis@hubari.nl" className="flex items-center gap-3 text-lg hover:text-primary"><Mail {...icon} className="text-muted-foreground" /> h.loohuis@hubari.nl</a></li>
            <li className="flex items-center gap-3 text-lg"><MapPin {...icon} className="shrink-0 text-muted-foreground" /> Zutphenstraat 10, Oldenzaal</li>
          </ul>
          <ButtonLink href={MAILTO} className="mt-8 w-full">Plan een kennismaking</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
