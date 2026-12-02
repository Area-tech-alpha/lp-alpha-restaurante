import Lp12Hero from "@/components/sections/lp12-hero";
import Lp12Objecoes from "@/components/sections/lp12-objecoes";
import Lp12Pizzaria from "@/components/sections/lp12-pizzaria";
import Lp12Depoimentos from "@/components/sections/lp12-depoimentos";
import Lp12Fechamento from "@/components/sections/lp12-fechamento";
import Lp12Bonus from "@/components/sections/lp12-bonus";
import Lp12Footer from "@/components/sections/lp12-footer";
import Tracker from "@/components/analytics/tracker";
import Clarity from "@/components/analytics/clarity";
import CountdownBar from "@/components/ui/countdown-bar";
import NatalPattern from "@/components/ui/natal-pattern";
import type { Theme } from "@/lib/variants";
import localFont from "next/font/local";

// Manual NatalAlpha: Playfair Display nos títulos/ofertas e Manrope no texto, as duas
// variáveis e auto-hospedadas. Declaradas aqui (e não no layout raiz) para o preload
// acontecer só nesta página.
const playfair = localFont({
  src: [
    { path: "../public/fonts/PlayfairDisplay-latin.woff2", weight: "400 900", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-italic-latin.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});
const manrope = localFont({
  src: "../public/fonts/Manrope-latin.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

// Composição do layout "natal" (lp-12). Fundos alternam vermelho → creme:
// hero, bônus 2, pizzaria e fechamento vermelhos; bônus 1, objeções e depoimentos creme. O chapéu é o rótulo do cronômetro fixo
// no topo, para o form caber na primeira tela do celular.
export default function Lp12Landing({
  variant,
  theme,
  countdown,
}: {
  variant: string;
  theme: Theme;
  countdown: { label: string; endsAt?: string };
}) {
  return (
    <div data-theme={theme} className={`${playfair.variable} ${manrope.variable} bg-lp-off`}>
      <CountdownBar label={countdown.label} endsAt={countdown.endsAt} />
      <main>
        <Tracker variant={variant} />
        <Clarity />
        <Lp12Hero variant={variant} />
        <NatalPattern />
        <Lp12Bonus />
        <NatalPattern reverse />
        <Lp12Objecoes />
        <Lp12Pizzaria />
        <NatalPattern />
        <Lp12Depoimentos />
        <Lp12Fechamento />
        <NatalPattern reverse />
      </main>
      <Lp12Footer />
    </div>
  );
}
