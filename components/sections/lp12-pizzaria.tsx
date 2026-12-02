import Lp12Cta from "@/components/sections/lp12-cta";
import AlphaMark from "@/components/ui/alpha-mark";
import { renderMarked, splitMarked } from "@/components/ui/natal-marked";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.pizzaria;

// Os dois valores saem da própria copy (*R$ 100 mil* no título, *R$ 228 mil* no texto).
const stats = [
  { value: splitMarked(c.title).marked, caption: c.statCaptions[0] },
  { value: splitMarked(c.paragraphs[0]).marked, caption: c.statCaptions[1] },
];

// Bordô com o chevron da Alpha quase invisível: copy à esquerda, valores à direita.
// O design prevê foto da Alpha's Pizzaria; não há foto no repo.
export default function Lp12Pizzaria() {
  return (
    <section aria-labelledby="lp12-pizzaria" className="natal-burgundy relative overflow-hidden px-5 py-14 sm:px-8 md:py-28">
      <AlphaMark className="natal-mark-bg natal-mark-section" />
      <ScrollFade className="relative mx-auto grid max-w-[1220px] items-center gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-20">
        <div>
          <div aria-hidden="true" className="mb-6 h-px w-14 bg-[var(--natal-champagne)]" />
          <h2 id="lp12-pizzaria" className="natal-section-title">
            {renderMarked(c.title, "font-[inherit]")}
          </h2>
          {c.paragraphs.map((p) => (
            <p key={p} className="natal-section-text">
              {renderMarked(p, "font-semibold text-[var(--natal-champagne-hi)]")}
            </p>
          ))}
          <Lp12Cta id="pizzaria" align="left" />
        </div>
        <dl aria-hidden="true" className="flex flex-col">
          {stats.map((s, i) => (
            <div key={s.value} className={i > 0 ? "mt-8 border-t border-[var(--natal-champagne)] pt-8" : ""}>
              <dt className="natal-stat-value">{s.value}</dt>
              <dd className="mt-2 text-[12px] font-semibold tracking-[.18em] text-[var(--natal-cream-soft)] uppercase">
                {s.caption}
              </dd>
            </div>
          ))}
        </dl>
      </ScrollFade>
    </section>
  );
}
