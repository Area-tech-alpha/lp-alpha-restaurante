import Lp12Cta from "@/components/sections/lp12-cta";
import { content } from "@/lib/content";

const c = content.natal.fechamento;

export default function Lp12Fechamento() {
  return (
    <section
      aria-labelledby="lp12-fechamento"
      className="border-t-4 border-lp-gold-2 bg-lp-panel px-4 py-14 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[820px] text-center">
        <h2
          id="lp12-fechamento"
          className="font-lp-display text-[clamp(1.7rem,4vw,2.8rem)] leading-[1.15] font-semibold text-lp-ink"
        >
          {c.title}
        </h2>
        <p className="mt-5 text-base leading-[1.65] text-lp-text-muted md:text-lg">{c.text}</p>
      </div>
      <Lp12Cta id="fechamento" />
    </section>
  );
}
