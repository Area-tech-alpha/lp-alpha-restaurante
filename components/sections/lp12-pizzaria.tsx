import Lp12Cta from "@/components/sections/lp12-cta";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.pizzaria;

export default function Lp12Pizzaria() {
  return (
    <section aria-labelledby="lp12-pizzaria" className="natal-light natal-gray px-4 py-14 sm:px-6 md:py-24">
      <ScrollFade className="mx-auto max-w-[820px] text-center">
        <h2
          id="lp12-pizzaria"
          className="font-lp-display text-[clamp(1.7rem,4vw,2.8rem)] leading-[1.15] font-semibold text-[var(--natal-title)]"
        >
          {c.title}
        </h2>
        <p className="mt-5 text-base leading-[1.65] text-lp-text-muted md:text-lg">{c.text}</p>
      </ScrollFade>
      <ScrollFade delay={100}>
        <Lp12Cta id="pizzaria" />
      </ScrollFade>
    </section>
  );
}
