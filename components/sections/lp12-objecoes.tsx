import Lp12Cta from "@/components/sections/lp12-cta";
import { renderItalics } from "@/components/ui/natal-marked";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.objecoes;

// Creme: título à esquerda (itálico em "não pesa no seu caixa"), parágrafos à direita.
export default function Lp12Objecoes() {
  return (
    <section aria-labelledby="lp12-objecoes" className="natal-ivory natal-ivory-deep px-5 py-14 sm:px-8 md:py-28">
      <ScrollFade className="mx-auto grid max-w-[1220px] gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16">
        <div>
          <div aria-hidden="true" className="mb-6 h-px w-14 bg-[var(--natal-champagne)]" />
          <h2 id="lp12-objecoes" className="natal-section-title">
            {renderItalics(c.title, "natal-title-italic")}
          </h2>
        </div>
        <div className="md:pt-12">
          {c.paragraphs.map((p) => (
            <p key={p} className="natal-section-text">
              {p}
            </p>
          ))}
          <Lp12Cta id="objecoes" align="left" />
        </div>
      </ScrollFade>
    </section>
  );
}
