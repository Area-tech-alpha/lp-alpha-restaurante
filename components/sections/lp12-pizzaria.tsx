import Lp12Cta from "@/components/sections/lp12-cta";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.pizzaria;

// O design prevê uma foto da Alpha's Pizzaria ao lado; não há foto no repo, então
// a seção fica em coluna única.
export default function Lp12Pizzaria() {
  return (
    <section aria-labelledby="lp12-pizzaria" className="natal-light natal-gray px-5 py-14 sm:px-8 md:py-28">
      <ScrollFade className="mx-auto max-w-[760px] text-center md:text-left">
        <div aria-hidden="true" className="mx-auto mb-6 h-px w-14 bg-[#C9995A] md:mx-0" />
        <h2 id="lp12-pizzaria" className="natal-section-title">
          {c.title}
        </h2>
        {c.paragraphs.map((p) => (
          <p key={p} className="natal-section-text">
            {p}
          </p>
        ))}
      </ScrollFade>
      <ScrollFade delay={100}>
        <Lp12Cta id="pizzaria" />
      </ScrollFade>
    </section>
  );
}
