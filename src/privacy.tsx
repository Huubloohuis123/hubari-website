import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { Header, Footer } from "@/components/Layout";
import { Container } from "@/components/ui";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-8">
      <h2 className="text-[20px] font-semibold tracking-[-0.01em]">{title}</h2>
      <div className="mt-3 space-y-3 text-[17px] leading-[1.65] text-muted-foreground">{children}</div>
    </section>
  );
}

function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header base="/" />
      <main>
        <Container className="max-w-[820px] py-16 md:py-24">
          <p className="mb-4 text-sm font-semibold text-primary">Privacy</p>
          <h1 className="text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[48px]">Privacyverklaring</h1>
          <p className="mt-6 text-lg leading-[1.6] text-muted-foreground">
            Hubari Engineering gaat zorgvuldig om met uw gegevens. Op deze pagina leest u welke gegevens wij verwerken als u deze website bezoekt of contact met ons opneemt. Laatst bijgewerkt: 15 december 2026.
          </p>
          <div className="mt-12">
            <Block title="Wie zijn wij">
              <p>Hubari Engineering, gevestigd aan de Zutphenstraat 10 in Oldenzaal. U bereikt ons via <a className="text-primary underline" href="mailto:h.loohuis@hubari.nl">h.loohuis@hubari.nl</a> of +31 6 23 64 78 71.</p>
            </Block>
            <Block title="Deze website">
              <p>Deze website gebruikt geen cookies, geen statistieken en geen trackers. Wij houden niet bij wie de site bezoekt.</p>
              <p>De site wordt gehost door GitHub (GitHub Pages). Zoals elke webserver legt GitHub technische gegevens vast, zoals uw IP-adres, om de dienst te beveiligen en goed te laten werken. Daar hebben wij geen toegang toe.</p>
            </Block>
            <Block title="Als u contact met ons opneemt">
              <p>Mailt of belt u ons, dan bewaren wij uw naam, de naam van uw bedrijf, uw e-mailadres of telefoonnummer en wat u ons vertelt. Dat gebruiken wij alleen om uw vraag te beantwoorden, een afspraak te maken en daarna contact met u te houden over uw vraag.</p>
              <p>Wij verkopen uw gegevens niet en delen ze niet met anderen voor hun eigen doelen. Onze e-mail loopt via Google Workspace.</p>
            </Block>
            <Block title="Hoe lang wij gegevens bewaren">
              <p>Wij bewaren contactgegevens zolang dat nodig is voor het contact met u, en uiterlijk twee jaar na het laatste contact. Wordt u klant, dan bewaren wij wat de wet voorschrijft, zoals de administratie (zeven jaar).</p>
            </Block>
            <Block title="Uw rechten">
              <p>U mag altijd vragen welke gegevens wij van u hebben, ze laten aanpassen of laten verwijderen. Stuur daarvoor een mail naar <a className="text-primary underline" href="mailto:h.loohuis@hubari.nl">h.loohuis@hubari.nl</a>. Wij reageren binnen vier weken.</p>
              <p>Bent u het niet eens met hoe wij met uw gegevens omgaan, dan kunt u een klacht indienen bij de Autoriteit Persoonsgegevens.</p>
            </Block>
            <Block title="Gegevens van onze klanten">
              <p>Werkt u met Hubari Engineering, dan verwerken wij gegevens in opdracht van uw bedrijf. Daarover maken wij vooraf schriftelijke afspraken in een verwerkersovereenkomst.</p>
            </Block>
          </div>
        </Container>
      </main>
      <Footer base="/" />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Privacy /></StrictMode>);
