import Lp12Cta from "@/components/sections/lp12-cta";
import AlphaMark from "@/components/ui/alpha-mark";
import { renderItalics } from "@/components/ui/natal-marked";
import { NatalBola, NatalFita } from "@/components/ui/natal-ornament";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.fechamento;

// Última dobra: vermelho, fita entrando pela esquerda e bola pendurada cortada na
// direita (só onde sobra margem; nunca sobre o texto).
export default function Lp12Fechamento() {
  return (
    <section aria-labelledby="lp12-fechamento" className="natal-cinematic relative overflow-hidden px-5 pt-[170px] pb-20 sm:px-8 md:pb-32 xl:pt-32">
      <AlphaMark className="natal-mark-bg natal-mark-section" />
      <NatalFita className="natal-close-fita" />
      <NatalBola className="natal-close-bola" />
      <ScrollFade className="relative z-[2] mx-auto max-w-[860px] text-center">
        <h2
          id="lp12-fechamento"
          className="font-lp-display text-[30px] leading-[1.2] font-medium tracking-[-0.01em] text-balance text-[var(--natal-cream)] md:text-[clamp(44px,4vw,56px)] md:leading-[1.15]"
        >
          <span className="block">{c.title}</span>
          <span className="block">{renderItalics(c.titleHighlight, "natal-title-italic")}</span>
        </h2>
        <div className="mx-auto mt-7 max-w-[680px] md:mt-10">
          {c.paragraphs.map((p) => (
            <p key={p} className="mb-3.5 text-base leading-[1.65] text-[var(--natal-cream-soft)] md:text-[18px]">
              {p}
            </p>
          ))}
        </div>
        <Lp12Cta id="fechamento" />
      </ScrollFade>
    </section>
  );
}
