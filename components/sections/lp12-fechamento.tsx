import Lp12Cta from "@/components/sections/lp12-cta";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const c = content.natal.fechamento;

export default function Lp12Fechamento() {
  return (
    <section aria-labelledby="lp12-fechamento" className="natal-red relative overflow-hidden px-5 py-20 sm:px-8 md:py-[170px]">
      <ScrollFade className="relative mx-auto max-w-[1000px] text-center">
        {/* Fita dourada contornando o título: some abaixo de 1060px (não cabe). */}
        <svg aria-hidden="true" focusable="false" viewBox="0 0 1880 900" className="natal-s5rib">
          <defs>
            <linearGradient id="s5-satin" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#7A511F" />
              <stop offset=".18" stopColor="#E9C48B" />
              <stop offset=".34" stopColor="#F6E1B5" />
              <stop offset=".55" stopColor="#C9995A" />
              <stop offset=".75" stopColor="#F3D9A6" />
              <stop offset="1" stopColor="#8E6330" />
            </linearGradient>
          </defs>
          <path
            d="M-40 760 C200 760 190 120 430 110 C800 98 1200 92 1470 140 C1640 170 1760 420 1920 520"
            fill="none"
            stroke="url(#s5-satin)"
            strokeWidth="38"
            strokeLinecap="round"
          />
        </svg>
        <h2
          id="lp12-fechamento"
          className="relative font-lp-display text-[28px] leading-[1.45] font-bold tracking-[-0.01em] text-balance text-[var(--natal-cream)] [text-shadow:0_2px_14px_rgba(30,0,2,0.6)] md:text-[clamp(40px,4.6vw,64px)] md:leading-[1.5]"
        >
          <span className="block">{c.title}</span>
          <em className="block font-semibold text-[var(--natal-gold)] italic">{c.titleHighlight}</em>
        </h2>
        <div className="relative mx-auto mt-7 max-w-[780px] md:mt-10">
          {c.paragraphs.map((p) => (
            <p key={p} className="mb-3.5 text-base leading-[1.6] text-[var(--natal-cream-soft)] md:mb-[18px] md:text-[19px]">
              {p}
            </p>
          ))}
        </div>
      </ScrollFade>
      <ScrollFade delay={100} className="relative">
        <Lp12Cta id="fechamento" />
      </ScrollFade>
    </section>
  );
}
