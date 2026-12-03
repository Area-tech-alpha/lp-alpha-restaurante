import BlackFridayHero from "@/components/sections/black-friday-hero";
import BlackFridayAlexandre from "@/components/sections/black-friday-alexandre";
import BlackFridayCardapio from "@/components/sections/black-friday-cardapio";
import BlackFridayDepoimentos from "@/components/sections/black-friday-depoimentos";
import BlackFridayFechamento from "@/components/sections/black-friday-fechamento";
import Footer from "@/components/sections/footer";
import Tracker from "@/components/analytics/tracker";
import Clarity from "@/components/analytics/clarity";
import CountdownBar from "@/components/ui/countdown-bar";
import BlackFridayTexto from "@/components/sections/black-friday-texto";
import BlackFridayVideos from "@/components/sections/black-friday-videos";
import { natalBf } from "@/lib/content";
import type { Theme } from "@/lib/variants";

// Composição das variações com layout "black-friday" (lp-11; lp-13 com edition "natal":
// copy da lp-12 e enfeites de Natal só no desktop). O chapéu vai como
// rótulo do cronômetro fixo no topo, para o form caber na primeira tela do celular.
export default function BlackFridayLanding({
  variant,
  theme,
  countdown,
  edition,
  mobileDecor = false,
}: {
  variant: string;
  theme: Theme;
  countdown: { label: string; endsAt?: string };
  edition?: "natal";
  mobileDecor?: boolean;
}) {
  if (edition === "natal") {
    return (
      <div data-theme={theme} className={`bf-natal bg-lp-off ${mobileDecor ? "bfn-mobile-decor" : ""}`}>
        <CountdownBar label={countdown.label} endsAt={countdown.endsAt} />
        <main>
          <Tracker variant={variant} />
          <Clarity />
          <BlackFridayHero variant={variant} hero={natalBf.hero} natal />
          <BlackFridayTexto id="objecoes" tone="light" layout="split" {...natalBf.objecoes} cta={natalBf.cta} />
          <BlackFridayTexto id="pizzaria" tone="dark" layout="center" mark {...natalBf.pizzaria} cta={natalBf.cta} />
          <BlackFridayVideos title={natalBf.depoimentos.title} cta={natalBf.cta} />
          <BlackFridayFechamento c={{ ...natalBf.fechamento, cta: natalBf.cta }} natal />
        </main>
        <Footer />
      </div>
    );
  }
  return (
    <div data-theme={theme} className="bg-lp-off">
      <CountdownBar label={countdown.label} endsAt={countdown.endsAt} />
      <main>
        <Tracker variant={variant} />
        <Clarity />
        <BlackFridayHero variant={variant} />
        <BlackFridayAlexandre />
        <BlackFridayCardapio />
        <BlackFridayDepoimentos />
        <BlackFridayFechamento />
      </main>
      <Footer />
    </div>
  );
}
