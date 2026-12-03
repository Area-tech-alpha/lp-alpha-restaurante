import Lp12Hero from "@/components/sections/lp12-hero";
import Lp12Objecoes from "@/components/sections/lp12-objecoes";
import Lp12Pizzaria from "@/components/sections/lp12-pizzaria";
import Lp12Depoimentos from "@/components/sections/lp12-depoimentos";
import Lp12Fechamento from "@/components/sections/lp12-fechamento";
import Lp12Footer from "@/components/sections/lp12-footer";
import Tracker from "@/components/analytics/tracker";
import Clarity from "@/components/analytics/clarity";
import NatalCountdown from "@/components/ui/natal-countdown";
import NatalPattern from "@/components/ui/natal-pattern";
import { isVariantSlug, variants, type Theme, type Variant } from "@/lib/variants";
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
// hero, pizzaria e fechamento vermelhos; objeções e depoimentos creme. Faixas
// NatalAlpha em divisórias alternadas: após o hero, pizzaria→depoimentos e antes do rodapé. O chapéu é o rótulo do cronômetro fixo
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
  const config: Variant | undefined = isVariantSlug(variant) ? variants[variant] : undefined;
  const brand = config?.brandLogo ?? "natal";
  return (
    <div data-theme={theme} className={`${playfair.variable} ${manrope.variable} bg-lp-off`}>
      <NatalCountdown label={countdown.label} endsAt={countdown.endsAt} visibleFrom={config?.countdownVisibleFrom} />
      <main>
        <Tracker variant={variant} />
        <Clarity />
        <Lp12Hero variant={variant} brand={brand} />
        <NatalPattern />
        <Lp12Objecoes />
        <Lp12Pizzaria />
        <NatalPattern reverse />
        <Lp12Depoimentos />
        <Lp12Fechamento />
        <NatalPattern />
      </main>
      <Lp12Footer brand={brand} />
    </div>
  );
}
