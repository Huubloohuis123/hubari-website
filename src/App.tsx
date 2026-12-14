import { useEffect, useState } from "react";
import {
  ArrowRight,
  GraduationCap,
  Handshake,
  ShieldCheck,
  RefreshCw,
  UserRound,
  Calculator,
  Check,
  FileText,
  Footprints,
  Languages,
  Layers,
  Mail,
  MapPin,
  Phone,
  Receipt,
  ScanSearch,
} from "lucide-react";
import iconMark from "@/assets/icon-512.png";
import overzicht from "@/assets/overzicht.png";
import medewerkersImg from "@/assets/medewerkers.png";
import offertesImg from "@/assets/offertes.png";
import blauwdrukImg from "@/assets/blauwdruk.png";
import { BrowserFrame, ButtonLink, Container, Eyebrow, H2, Lead, Pill, Reveal, Section, icon } from "@/components/ui";
import { Header, Footer } from "@/components/Layout";
import { OfficeScene } from "@/components/OfficeScene";
import { LiveScene } from "@/components/LiveScene";
import { PlaudScene } from "@/components/PlaudScene";
import { KoppelWeb } from "@/components/KoppelWeb";
import { TeamScene } from "@/components/TeamScene";
import { cn } from "@/lib/utils";

import { BOEK_URL, KENNISMAKING } from "@/config";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Live />
        <Problem />
        <HowItWorks />
        <Plaud />
        <Employees />
        <Koppelingen />
        <Team />
        <Why />
        <Security />
        <Branches />
        <Start />
        <Faq />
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
          <Pill className="h-8 text-sm">Koppelen · Voorbereiden · U beslist</Pill>
          <h1 className="mt-6 text-[42px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[64px]">
            De digitale <span className="highlight">binnendienst</span> voor technische bedrijven
          </h1>
          <p className="mt-6 max-w-[600px] text-lg leading-[1.6] text-muted-foreground">
            Hubari koppelt de software die u al heeft en laat AI-medewerkers het papierwerk voorbereiden: offertes, verslagen en opvolging. U kijkt het na en drukt op versturen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#contact">Plan een kennismaking</ButtonLink>
            <ButtonLink href="#live" variant="secondary">Zie het werken</ButtonLink>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Opgericht door een werktuigbouwkundig ingenieur (MSc) · Oldenzaal</p>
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

function Live() {
  return (
    <Section id="live" className="pt-8 md:pt-16">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <Eyebrow>Zie het werken</Eyebrow>
          <H2>Eén opdracht. Hubari zoekt het uit en zet het klaar.</H2>
        </div>
        <p className="max-w-[440px] text-lg leading-[1.6] text-muted-foreground">
          Hubari zoekt de gegevens op in uw eigen software, maakt het concept en vraagt alleen wat het niet zeker weet.
        </p>
      </Reveal>
      <Reveal>
        <LiveScene />
      </Reveal>
    </Section>
  );
}

const problems = [
  ["Een offerte maken uit een rapport, bestek of tekening kost uren.", "Hubari leest het document en zet de offerte klaar, met bij elke regel de bron."],
  ["Wat in de offerte staat, tikken we na de opdracht nog een keer over in de boekhouding.", "Hubari zet de offerte door naar uw boekhouding. Eén keer invoeren is genoeg."],
  ["Urenbriefjes en werkbonnen worden met de hand overgetypt in Excel.", "Hubari leest briefjes, foto's en werkbonnen en zet de uren klaar voor de nacalculatie."],
  ["Na een bouwvergadering zit ik nog een half uur te tikken.", "Hubari maakt van de opname een verslag, taken en een conceptmail."],
  ["Inkooporders en bevestigingen komen als pdf in de mail. Iemand zet ze er met de hand bij.", "Hubari leest de pdf, koppelt hem aan de juiste order en meldt wat afwijkt."],
  ["Offertes die we versturen, worden niet nagebeld.", "Hubari houdt bij wie nog niet reageerde en zet de nabelmail klaar."],
] as const;

function Problem() {
  return (
    <Section alt>
      <Reveal>
        <Eyebrow>Herkent u dit?</Eyebrow>
        <H2>Het ERP staat er. Alles eromheen niet.</H2>
        <Lead>
          In de meeste technische bedrijven zit het werk niet ín de software, maar ertussen. Een aanvraag komt binnen per mail, iemand zoekt de gegevens op in drie programma's, tikt alles over in een offerte en vergeet daarna op te volgen. Softwareleveranciers bouwen AI in hun eigen pakket. Hubari doet het werk tussen de pakketten.
        </Lead>
      </Reveal>
      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {problems.map(([q, a]) => (
          <Reveal key={q} className="flex h-full flex-col justify-between rounded-xl border border-border bg-background p-7">
            <div>
              <span aria-hidden className="block text-[40px] font-semibold leading-none text-primary">“</span>
              <p className="mt-1 text-[17px] font-semibold leading-[1.5]">{q}</p>
            </div>
            <p className="mt-6 border-t border-dashed border-border pt-4 text-[15px] leading-[1.55] text-muted-foreground">
              <span className="font-semibold text-primary">Hubari</span> {a.replace(/^Hubari /, "")}
            </p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 flex flex-col gap-4 rounded-xl border border-border bg-background p-7 md:flex-row md:items-center md:justify-between">
        <p className="text-[19px] font-semibold tracking-[-0.01em]">Te klein voor een nieuw ERP, te druk voor nog meer typwerk?</p>
        <p className="max-w-[460px] text-[16px] leading-[1.55] text-muted-foreground">Hubari vervangt geen software. Het koppelt wat er al is en neemt het overtypen over.</p>
      </Reveal>
    </Section>
  );
}

function HowItWorks() {
  return (
    <Section id="hoe-het-werkt">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <Eyebrow>Zo werkt het</Eyebrow>
          <H2>Eén bericht. Het kantoor doet het voorwerk.</H2>
        </div>
        <p className="max-w-[440px] text-lg leading-[1.6] text-muted-foreground">
          U geeft de opdracht vanaf de bouwplaats. Hubari zet het werk uit bij de juiste afdeling. U beslist alleen bij echte keuzes.
        </p>
      </Reveal>
      <Reveal>
        <OfficeScene />
      </Reveal>
    </Section>
  );
}

function Plaud() {
  return (
    <Section id="opnames" alt>
      <div className="grid items-end gap-6 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Gesprekken en opnames</Eyebrow>
          <H2>Klaar voordat u achter uw bureau zit</H2>
        </Reveal>
        <Reveal>
          <p className="max-w-[520px] text-lg leading-[1.6] text-muted-foreground">
            Neem het gesprek op de bouwplaats op met uw telefoon of een klein opnameapparaat. Zodra u de opname stopt, maakt Hubari er vanzelf een verslag, taken en een conceptmail van, en zet die klaar in de software die u al heeft. Niets overtypen: als u achter uw bureau zit, hoeft u alleen nog goed te keuren.
          </p>
        </Reveal>
      </div>
      <Reveal className="mt-12">
        <PlaudScene />
      </Reveal>
      <p className="mt-4 text-sm text-muted-foreground">Fictief voorbeeld. Vraag altijd toestemming voordat u een gesprek opneemt.</p>
    </Section>
  );
}

const employees = [
  [Mail, "Postbode", "Leest mail en WhatsApp en zet elk bericht bij de juiste klant."],
  [FileText, "Rapportlezer", "Leest rapporten en bestekken en haalt elke bron eruit, met de pagina erbij."],
  [Calculator, "Offertemaker", "Rekent met uw eigen tarieven een conceptofferte uit."],
  [Phone, "Opvolger", "Houdt bij welke klant nog niet reageerde en zegt wie u kunt nabellen."],
  [Receipt, "Finance", "Zet betalingen en klantgegevens klaar voor boekhouding en CRM."],
] as const;

function Employees() {
  return (
    <Section id="medewerkers">
      <Reveal>
        <Eyebrow>AI-medewerkers</Eyebrow>
        <H2>Een team dat het voorbereidende werk doet</H2>
        <Lead>Elke AI-medewerker doet één klus, met de software die u al heeft. U ziet wat ze klaarzetten en beslist zelf.</Lead>
      </Reveal>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {employees.map(([I, n, d]) => (
          <Reveal key={n} className="rounded-xl border border-border p-6">
            <I {...icon} className="text-primary" />
            <h3 className="mt-6 font-semibold">{n}</h3>
            <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">{d}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16">
        <BrowserFrame src={medewerkersImg} alt="Scherm met de AI-medewerkers in de Hubari-app" maxHeight={[480, 280]} />
      </Reveal>
      <p className="mt-2 text-sm text-muted-foreground">Mist u een medewerker? Beschrijf de klus, dan zetten wij hem voor u klaar.</p>
    </Section>
  );
}

function Koppelingen() {
  return (
    <Section id="koppelingen" alt>
      <Reveal className="mb-14">
        <Eyebrow>Koppelingen</Eyebrow>
        <H2>Werkt met de software die u al heeft</H2>
        <Lead>U hoeft niets te verhuizen. Hubari koppelt wat er al is. Heeft een programma geen koppeling, dan werken we via een export of via de browser.</Lead>
      </Reveal>
      <KoppelWeb />
      <p className="mt-8 text-[13px] text-muted-foreground">Merken en logo's zijn van hun eigenaars. Een logo betekent dat Hubari met dat pakket kan werken, niet dat wij partner zijn. Koppelingen richten we per klant in.</p>
    </Section>
  );
}

function Team() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <Reveal>
          <div className="mb-4 flex items-center gap-3">
            <p className="text-sm font-semibold text-primary">Samenwerken</p>
            <span className="rounded-full border border-border px-2 py-0.5 text-[12px] text-muted-foreground">In ontwikkeling</span>
          </div>
          <H2>Eén omgeving voor het hele team</H2>
          <Lead>Iedere collega ziet wat er voor hem klaarstaat. U stuurt een klus met één klik door, en iedereen ziet alleen wat hij mag zien.</Lead>
          <ul className="mt-8 space-y-3">
            {[
              "Een eigen klaarzet-lijst per collega",
              "Vragen stellen en doorsturen in de klus zelf",
              "Rechten per rol: calculatie, binnendienst, uitvoering",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[16px]">
                <Check {...icon} className="shrink-0 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <TeamScene />
        </Reveal>
      </div>
    </Section>
  );
}

const compare = [
  ["Voor wie", "Elk bedrijf: webshops, praktijken, marketing.", "Alleen technische bedrijven met projectwerk."],
  ["Wie het bouwt", "Een marketeer of softwarebouwer.", "Een werktuigbouwkundig ingenieur (MSc)."],
  ["Waar het om draait", "Websites, advertenties, chatbots.", "Tekeningen, bestekken, rapporten, calculaties en werkvoorbereiding."],
  ["Wat u moet uitleggen", "Hoe uw vak werkt.", "Niets. We spreken uw taal en lopen eerst mee."],
  ["Wat u krijgt", "Het resultaat.", "Het resultaat, met bij elk getal de bron tot op de pagina."],
] as const;

const reasons = [
  [Languages, "Wij spreken uw taal.", "Tekening, bestek, calculatie, werkvoorbereiding: Hubari is opgericht door een werktuigbouwkundig ingenieur (ir., MSc Mechanical Engineering). U hoeft uw werk niet uit te leggen."],
  [Footprints, "Eerst meelopen, dan bouwen.", "Geen vragenlijst. We kijken mee op de zaak, tekenen een blauwdruk van uw bedrijf en bouwen dan de eerste medewerker op uw eigen werk."],
  [Layers, "Over al uw software heen.", "Geen nieuw pakket dat u moet leren, maar de laag die uw bestaande programma's laat samenwerken."],
  [ScanSearch, "Controleerbaar tot op de pagina.", "Bij elk getal staat waar het vandaan komt. Zo controleert u een offerte in seconden in plaats van in een uur."],
] as const;

function Why() {
  return (
    <Section id="waarom" alt>
      <Reveal>
        <Eyebrow>Waarom Hubari</Eyebrow>
        <H2>Gebouwd door een ingenieur, niet door een softwareverkoper</H2>
        <Lead>Er zijn genoeg bureaus die AI voor elk bedrijf bouwen: van webshop tot praktijk. Hubari doet één ding: technische bedrijven. Dat ziet u terug in hoe we werken.</Lead>
      </Reveal>
      <Reveal className="mt-12 overflow-hidden rounded-xl border border-border bg-background">
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-border text-[13px] font-semibold">
          <span className="px-5 py-4 text-muted-foreground" />
          <span className="px-5 py-4 text-muted-foreground">Algemeen AI-bureau</span>
          <span className="flex items-center gap-2 bg-accent px-5 py-4 text-primary"><img src={iconMark} alt="" className="size-4" /> Hubari</span>
        </div>
        {compare.map(([k, a, b]) => (
          <div key={k} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-border text-[15px] leading-[1.5] last:border-b-0">
            <span className="px-5 py-4 font-semibold">{k}</span>
            <span className="px-5 py-4 text-muted-foreground">{a}</span>
            <span className="bg-accent/50 px-5 py-4">{b}</span>
          </div>
        ))}
      </Reveal>
      <div className="mt-16 grid border-t border-border sm:grid-cols-2">
        {reasons.map(([I, t, d], i) => (
          <Reveal key={t} className={cn("border-b border-border py-10 sm:px-10", i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0")}>
            <I {...icon} className="text-primary" />
            <h3 className="mt-6 text-lg font-semibold">{t}</h3>
            <p className="mt-2 max-w-[600px] text-lg leading-[1.6] text-muted-foreground">{d}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16">
        <BrowserFrame
          src={blauwdrukImg}
          alt="De blauwdruk van een bedrijf in de Hubari-app"
          caption="De blauwdruk: uw software, uw werkstromen en waar de tijd weglekt. Fictief voorbeeld."
          maxHeight={[560, 280]}
        />
      </Reveal>
    </Section>
  );
}

const routes = [
  ["Standaard", "Zakelijke AI", "Zakelijke voorwaarden, uw gegevens worden niet gebruikt om AI te trainen."],
  ["Op aanvraag", "Europese route", "De verwerking blijft in Europa."],
  ["Op offerte", "Bij u in huis", "Hubari op uw eigen server."],
] as const;

function Security() {
  return (
    <Section id="veiligheid">
      <Reveal>
        <Eyebrow>Veiligheid</Eyebrow>
        <H2>U beslist ook waar uw gegevens heen gaan</H2>
        <Lead>Veel collega's gebruiken al gratis AI-apps, vaak met klantgegevens. Hubari brengt eerst in kaart wat waar heen mag, en legt eerlijk uit welke route bij u past.</Lead>
      </Reveal>
      <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        <div aria-hidden className="absolute left-5 right-5 top-[52px] hidden h-px bg-border md:block" />
        {routes.map(([label, t, d], i) => (
          <Reveal key={t} className="relative">
            <p className="h-6 text-[13px] text-muted-foreground">{label}</p>
            <span className="relative mt-2 flex size-10 items-center justify-center rounded-full border border-primary bg-background text-sm font-semibold text-primary">{i + 1}</span>
            <h3 className="mt-6 text-lg font-semibold">{t}</h3>
            <p className="mt-2 max-w-[360px] text-lg leading-[1.6] text-muted-foreground">{d}</p>
          </Reveal>
        ))}
      </div>
      <ul className="mt-16 flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:gap-10">
        {["Niets de deur uit zonder uw akkoord", "Elke actie in een logboek", "Koppelingen alleen met de rechten die nodig zijn"].map((t) => (
          <li key={t} className="flex items-center gap-2 text-sm">
            <Check {...icon} className="shrink-0 text-primary" /> {t}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const branches = [
  { name: "Asbestsanering en sloop", line: "Van inventarisatierapport naar conceptofferte, met bij elke regel de pagina waar het vandaan komt.", from: "Inventarisatierapport", to: "Conceptofferte met bronnen", img: true },
  { name: "Metaal en machinebouw", line: "Van tekening of aanvraag naar een calculatie en de werkvoorbereiding.", from: "Tekening of aanvraag", to: "Calculatie en werkvoorbereiding" },
  { name: "Gevelbouw", line: "Van bestek naar calculatie, zonder alles over te tikken.", from: "Bestek", to: "Calculatie" },
  { name: "Grond-, weg- en waterbouw", line: "Van aanbestedingsstukken naar een inschrijving.", from: "Aanbestedingsstukken", to: "Inschrijving" },
];

const slugs = ["asbest", "metaal", "gevelbouw", "gww"];

function Branches() {
  const [tab, setTab] = useState(0);
  useEffect(() => {
    const kies = () => {
      const m = location.hash.match(/^#branche-(.+)$/);
      const i = m ? slugs.indexOf(m[1]) : -1;
      if (i >= 0) {
        setTab(i);
        document.getElementById("branches")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    kies();
    window.addEventListener("hashchange", kies);
    return () => window.removeEventListener("hashchange", kies);
  }, []);
  const b = branches[tab];
  return (
    <Section id="branches" alt>
      <Reveal>
        <Eyebrow>Branches</Eyebrow>
        <H2>Per branche, in de taal van uw vak</H2>
      </Reveal>
      <div role="tablist" aria-label="Branches" className="no-scrollbar mt-12 flex gap-2 overflow-x-auto border-b border-border">
        {branches.map((x, i) => (
          <button
            key={x.name}
            role="tab"
            type="button"
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={cn(
              "-mb-px shrink-0 border-b-2 px-1 pb-4 pr-6 text-left text-[15px] font-semibold transition-colors",
              tab === i ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <p className="max-w-[520px] text-lg leading-[1.6] text-muted-foreground">{b.line}</p>
        <div key={tab} className="rise">
          <div className="bg-dots relative rounded-xl border border-border bg-background p-6 sm:p-8">
            <div className="grid grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)]">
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
            <p className="mt-6 text-center text-[13px] text-muted-foreground">U keurt alles goed voordat het verstuurd wordt.</p>
          </div>
          {b.img && <BrowserFrame src={offertesImg} alt="Offertes in de Hubari-app" className="mt-6" maxHeight={[360, 220]} />}
        </div>
      </div>
      <p className="mt-12 text-sm text-muted-foreground">Uw branche staat er niet bij? Het werk tussen de programma's lijkt overal op elkaar.</p>
    </Section>
  );
}

const startSteps = [
  ["Kennismaking", "We komen een uur langs en kijken hoe het werk nu loopt.", "Gratis"],
  ["Blauwdruk", "U krijgt een tekening van uw software en werkstromen, met de plekken waar tijd weglekt.", "Gratis"],
  ["Eerste AI-medewerker", "We bouwen de oplossing voor één klus, op uw eigen werk.", "Vaste prijs vooraf"],
] as const;

function Start() {
  return (
    <Section id="aanpak">
      <Reveal>
        <Eyebrow>Zo begint u</Eyebrow>
        <H2>Klein beginnen, met één klus</H2>
      </Reveal>
      <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        <div aria-hidden className="absolute left-5 right-[33%] top-5 hidden border-t border-dashed border-primary/50 md:block" />
        {startSteps.map(([t, d, l], i) => (
          <li key={t} className="relative">
            <span className="relative flex size-10 items-center justify-center rounded-full border border-primary bg-background text-sm font-semibold text-primary">{i + 1}</span>
            <h3 className="mt-6 text-lg font-semibold">{t}</h3>
            <p className="mt-2 max-w-[360px] text-lg leading-[1.6] text-muted-foreground">{d}</p>
            <span className="mt-4 inline-flex rounded-full bg-accent px-3 py-1 text-sm font-semibold text-primary">{l}</span>
          </li>
        ))}
      </ol>
      <Reveal className="mt-16 scroll-mt-24">
        <div id="partner" className="grid gap-10 rounded-2xl border border-border bg-muted p-8 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex size-10 items-center justify-center rounded-full border border-primary bg-background text-primary">
                <Handshake {...icon} />
              </span>
              <span className="text-sm font-semibold text-primary">Daarna</span>
            </div>
            <h3 className="mt-6 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em]">Uw vaste AI-partner</h3>
            <p className="mt-4 max-w-[480px] text-lg leading-[1.6] text-muted-foreground">
              Wij blijven. U heeft één vast aanspreekpunt, uw team leert werken met Hubari en AI, en u gaat mee met de nieuwste AI die bij uw werk past. De volgende klus kiezen we samen.
            </p>
          </div>
          <ul className="grid content-center gap-x-8 gap-y-6 sm:grid-cols-2">
            {partner.map(([I, t, d]) => (
              <li key={t} className="flex gap-3">
                <I {...icon} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="mt-1 block text-[15px] leading-[1.55] text-muted-foreground">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

const partner = [
  [UserRound, "Eén vast aanspreekpunt", "Geen helpdesk, maar iemand die uw bedrijf kent."],
  [RefreshCw, "Altijd de nieuwste AI", "AI verandert snel. Komt er iets beters bij dat bij uw werk past, dan zetten wij het voor u in."],
  [GraduationCap, "Uw team leert mee", "Uitleg op de werkvloer, in gewone taal."],
  [ShieldCheck, "Veilig AI-gebruik", "Gebruiken collega's ChatGPT? We spreken af wat veilig kan."],
] as const;

const faqs = [
  ["Wat doet Hubari precies?", "Hubari koppelt de software die u al heeft en laat AI-medewerkers het voorbereidende papierwerk doen: offertes, verslagen, opvolging en administratie. U kijkt het na en beslist. We beginnen bij de klus die u nu de meeste tijd kost."],
  ["Voor welke bedrijven is Hubari?", "Voor technische bedrijven met projectwerk, van ongeveer 10 tot 100 mensen: onder meer asbestsanering en sloop, metaal en machinebouw, gevelbouw en grond-, weg- en waterbouw. Niet voor marketing of webshops."],
  ["Wat kost het?", "De kennismaking en de blauwdruk zijn gratis. Daarna krijgt u voor de eerste AI-medewerker een vaste prijs, vooraf op papier, plus een vast bedrag per maand voor beheer, updates en de AI zelf. Geen verrassingen achteraf."],
  ["Moeten we nieuwe software gaan gebruiken?", "Nee. Hubari werkt met wat u al heeft, zoals Outlook, Excel, uw boekhouding en uw ERP. Heeft een programma geen koppeling, dan werken we via een export of via de browser."],
  ["We gebruiken al ChatGPT. Wat voegt Hubari toe?", "ChatGPT moet u zelf bedienen en kent uw bedrijf niet. Hubari werkt met uw eigen documenten, tarieven en software, zet het werk klaar en laat bij elke regel zien waar het vandaan komt. En we spreken af wat veilig kan met klantgegevens."],
  ["Wat gebeurt er met onze gegevens?", "We gebruiken zakelijke AI-diensten die niet trainen op uw gegevens, en leggen vooraf vast wat waar heen gaat in een verwerkersovereenkomst. U kiest de route die past: standaard, in Europa of bij u in huis."],
  ["Wat als we willen stoppen?", "Dan stopt u. Uw gegevens blijven van u en u krijgt ze mee."],
  ["Waarom een ingenieur?", "Omdat het papierwerk in een technisch bedrijf over techniek gaat: tekeningen, bestekken, rapporten en calculaties. Hubari is opgericht door een werktuigbouwkundig ingenieur (MSc). U hoeft uw werk niet uit te leggen."],
] as const;

function Faq() {
  return (
    <Section id="vragen" alt>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <Eyebrow>Vragen</Eyebrow>
          <H2>Veelgestelde vragen</H2>
          <p className="mt-6 max-w-[360px] text-lg leading-[1.6] text-muted-foreground">Staat uw vraag er niet bij? Bel of mail gerust. U spreekt degene die het bouwt.</p>
          <ButtonLink href={KENNISMAKING} variant="secondary" className="mt-8">Plan een kennismaking</ButtonLink>
        </Reveal>
        <Reveal>
          <div className="border-t border-border">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[640px] pb-6 text-[16px] leading-[1.65] text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-accent py-16 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <Reveal>
          <H2>Wat is bij u het klusje waar elke week weer tijd in gaat?</H2>
          <Lead className="text-foreground/75">Plan een kennismaking. We komen langs, kijken mee en maken gratis een blauwdruk. Daarna beslist u zelf.</Lead>
        </Reveal>
        <Reveal className="rounded-xl border border-border bg-background p-8">
          <ul className="space-y-4">
            <li><a href="tel:+31623647871" className="flex items-center gap-3 text-lg hover:text-primary"><Phone {...icon} className="text-muted-foreground" /> +31 6 23 64 78 71</a></li>
            <li><a href="mailto:h.loohuis@hubari.nl" className="flex items-center gap-3 text-lg hover:text-primary"><Mail {...icon} className="text-muted-foreground" /> h.loohuis@hubari.nl</a></li>
            <li className="flex items-center gap-3 text-lg"><MapPin {...icon} className="text-muted-foreground" /> Oldenzaal</li>
          </ul>
          <ButtonLink href={KENNISMAKING} className="mt-8 w-full">{BOEK_URL ? "Kies zelf een moment" : "Plan een kennismaking"}</ButtonLink>
          <p className="mt-3 text-center text-[13px] text-muted-foreground">Gratis · een uur · bij u op de zaak · u zit nergens aan vast</p>
        </Reveal>
      </Container>
    </section>
  );
}
