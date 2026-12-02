import Lp12Cta from "@/components/sections/lp12-cta";
import Lp12Videos from "@/components/sections/lp12-videos";
import NatalDivider from "@/components/ui/natal-divider";
import { renderItalics } from "@/components/ui/natal-marked";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.depoimentos;

export default function Lp12Depoimentos() {
  return (
    <section aria-labelledby="lp12-depoimentos" className="natal-ivory px-5 py-14 sm:px-8 md:py-28">
      <div className="mx-auto max-w-[1000px]">
        <ScrollFade className="text-center">
          <NatalDivider />
          <h2 id="lp12-depoimentos" className="natal-section-title mx-auto max-w-[860px]">
            {renderItalics(c.title, "natal-title-italic")}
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
