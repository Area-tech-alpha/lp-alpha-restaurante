import Lp12Cta from "@/components/sections/lp12-cta";
import Lp12Videos from "@/components/sections/lp12-videos";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.depoimentos;

export default function Lp12Depoimentos() {
  return (
    <section aria-labelledby="lp12-depoimentos" className="natal-light px-4 py-14 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <ScrollFade>
          <h2
            id="lp12-depoimentos"
            className="mx-auto max-w-[820px] text-center font-lp-display text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-[var(--natal-title)]"
          >
            {c.title}
          </h2>
        </ScrollFade>
        <ScrollFade delay={100}>
          <Lp12Videos />
        </ScrollFade>
      </div>
      <ScrollFade delay={150}>
        <Lp12Cta id="depoimentos" />
      </ScrollFade>
    </section>
  );
}
