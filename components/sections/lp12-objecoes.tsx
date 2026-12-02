import Lp12Cta from "@/components/sections/lp12-cta";
import { content } from "@/lib/content";

const c = content.natal.objecoes;

export default function Lp12Objecoes() {
  return (
    <section aria-labelledby="lp12-objecoes" className="natal-light px-4 py-14 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[820px] text-center">
        <h2
          id="lp12-objecoes"
          className="font-lp-display text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-[var(--natal-title)]"
        >
          {c.title}
        </h2>
        <p className="mt-5 text-base leading-[1.6] text-lp-text-muted md:text-lg">{c.text}</p>
      </div>
      <Lp12Cta id="objecoes" />
    </section>
  );
}
