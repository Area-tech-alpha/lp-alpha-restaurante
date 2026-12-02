import Lp12Cta from "@/components/sections/lp12-cta";
import NatalDivider from "@/components/ui/natal-divider";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.objecoes;

export default function Lp12Objecoes() {
  return (
    <section aria-labelledby="lp12-objecoes" className="natal-light px-5 py-12 sm:px-8 md:pt-[104px] md:pb-[120px]">
      <ScrollFade className="mx-auto max-w-[760px] text-center">
        <NatalDivider />
        <h2 id="lp12-objecoes" className="natal-section-title">
          {c.title}
        </h2>
        {c.paragraphs.map((p) => (
          <p key={p} className="natal-section-text">
            {p}
          </p>
        ))}
      </ScrollFade>
      <ScrollFade delay={100}>
        <Lp12Cta id="objecoes" />
      </ScrollFade>
    </section>
  );
}
