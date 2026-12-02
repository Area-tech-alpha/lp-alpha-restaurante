import Lp12Cta from "@/components/sections/lp12-cta";
import AlphaMark from "@/components/ui/alpha-mark";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.pizzaria;

// Bordô com o chevron da Alpha quase invisível: título, texto e botão centralizados.
export default function Lp12Pizzaria() {
  return (
    <section aria-labelledby="lp12-pizzaria" className="natal-burgundy relative overflow-hidden px-5 py-14 sm:px-8 md:py-28">
      <AlphaMark className="natal-mark-bg natal-mark-section" />
      <ScrollFade className="relative mx-auto max-w-[820px] text-center">
        <div aria-hidden="true" className="mx-auto mb-6 h-px w-14 bg-[var(--natal-champagne)]" />
        <h2 id="lp12-pizzaria" className="natal-section-title">
          {c.title}
        </h2>
        {c.paragraphs.map((p) => (
          <p key={p} className="natal-section-text">
            {p}
          </p>
        ))}
        <Lp12Cta id="pizzaria" />
      </ScrollFade>
    </section>
  );
}
