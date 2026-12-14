import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Check, Mail, Phone } from "lucide-react";
import "./styles.css";
import { Header, Footer } from "@/components/Layout";
import { Container, icon } from "@/components/ui";
import { BOEK_URL, MAILTO } from "@/config";

const stappen = [
  ["We kijken mee", "Hoe loopt het werk nu? Welke programma's gebruikt u, wie doet wat en waar blijft het liggen?"],
  ["U vertelt welk klusje tijd kost", "Dat ene klusje dat elke week weer uren kost. Dat is waar we beginnen."],
  ["U krijgt gratis de blauwdruk", "Een tekening van uw software en werkstromen, met de plekken waar tijd weglekt. Daarna beslist u zelf."],
] as const;

function Kennismaking() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header base="/" />
      <main>
        <Container className="py-14 md:py-24">
          <nav className="mb-8 text-[13px] text-muted-foreground" aria-label="Kruimelpad">
            <a href="/" className="hover:text-foreground">Home</a> <span className="mx-1">/</span> Kennismaking
          </nav>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <div>
              <p className="mb-4 text-sm font-semibold text-primary">Kennismaking</p>
              <h1 className="text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[52px]">Zullen we een kop koffie drinken?</h1>
              <p className="mt-6 max-w-[520px] text-lg leading-[1.6] text-muted-foreground">
                Een uur, gratis, bij u op de zaak. U spreekt degene die het bouwt: een werktuigbouwkundig ingenieur (ir.). U hoeft uw werk niet uit te leggen.
              </p>
              <ol className="mt-10 space-y-6">
                {stappen.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary text-sm font-semibold text-primary">{i + 1}</span>
                    <span>
                      <span className="block text-[17px] font-semibold">{t}</span>
                      <span className="mt-1 block text-[16px] leading-[1.55] text-muted-foreground">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-[15px]">
                {["Gratis", "U zit nergens aan vast", "Liever online? Kan ook"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check {...icon} className="text-primary" /> {t}</li>
                ))}
              </ul>
            </div>

            <div>
              {BOEK_URL ? (
                <div>
                  <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-product">
                    <iframe src={BOEK_URL} title="Kies een moment voor de kennismaking" className="block h-[760px] w-full border-0" loading="lazy" />
                  </div>
                  <p className="mt-4 text-[13px] text-muted-foreground">
                    Lukt het niet of past geen moment? Bel <a href="tel:+31623647871" className="text-foreground hover:text-primary">+31 6 23 64 78 71</a> of mail <a href={MAILTO} className="text-foreground hover:text-primary">h.loohuis@hubari.nl</a>.
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-border bg-muted p-8 md:p-10">
                  <p className="text-[22px] font-semibold tracking-[-0.01em]">Plan een moment</p>
                  <p className="mt-3 max-w-[440px] text-[16px] leading-[1.6] text-muted-foreground">
                    Bel of mail, dan spreken we samen een dag af die u past. Meestal kan het nog dezelfde week.
                  </p>
                  <div className="mt-8 space-y-3">
                    <a href="tel:+31623647871" className="flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-4 text-[17px] font-semibold hover:border-primary">
                      <Phone {...icon} className="text-primary" /> +31 6 23 64 78 71
                    </a>
                    <a href={MAILTO} className="flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-4 text-[17px] font-semibold hover:border-primary">
                      <Mail {...icon} className="text-primary" /> h.loohuis@hubari.nl
                    </a>
                  </div>
                  <p className="mt-6 text-[13px] text-muted-foreground">Krijgt u mijn voicemail, dan bel ik dezelfde dag terug.</p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </main>
      <Footer base="/" />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Kennismaking /></StrictMode>);
