import Lp12Cta from "@/components/sections/lp12-cta";
import Lp12Videos from "@/components/sections/lp12-videos";
import { content } from "@/lib/content";

const c = content.natal.depoimentos;

export default function Lp12Depoimentos() {
  return (
    <section aria-labelledby="lp12-depoimentos" className="natal-light px-4 py-14 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="lp12-depoimentos"
          className="mx-auto max-w-[820px] text-center font-lp-display text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-[var(--natal-title)]"
        >
          {c.title}
        </h2>
        <Lp12Videos />
      </div>
      <Lp12Cta id="depoimentos" />
    </section>
  );
}
