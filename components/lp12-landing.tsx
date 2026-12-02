import Lp12Hero from "@/components/sections/lp12-hero";
import Lp12Objecoes from "@/components/sections/lp12-objecoes";
import Lp12Pizzaria from "@/components/sections/lp12-pizzaria";
import Lp12Depoimentos from "@/components/sections/lp12-depoimentos";
import Lp12Fechamento from "@/components/sections/lp12-fechamento";
import Footer from "@/components/sections/footer";
import Tracker from "@/components/analytics/tracker";
import Clarity from "@/components/analytics/clarity";
import NatalPattern from "@/components/ui/natal-pattern";
import CountdownBar from "@/components/ui/countdown-bar";
import type { Theme } from "@/lib/variants";
import localFont from "next/font/local";

// Playfair Display (variável, 400–900 + itálico) só nos títulos da lp-12. Declarada
// aqui (e não no layout raiz) para o preload acontecer só nesta página. O corpo usa
// a Inter que o layout raiz já carrega.
const playfair = localFont({
  src: [
    { path: "../public/fonts/PlayfairDisplay-latin.woff2", weight: "400 900", style: "normal" },
    { path: "../public/fonts/PlayfairDisplay-italic-latin.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

// Composição do layout "natal" (lp-12). O chapéu é o rótulo do cronômetro fixo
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
    <div data-theme={theme} className={`${playfair.variable} bg-lp-off`}>
      <CountdownBar label={countdown.label} endsAt={countdown.endsAt} />
      <main>
        <Tracker variant={variant} />
        <Clarity />
        <Lp12Hero variant={variant} />
        <NatalPattern />
        <Lp12Objecoes />
        <Lp12Pizzaria />
        <Lp12Depoimentos />
        <Lp12Fechamento />
      </main>
      <Footer />
    </div>
  );
}
