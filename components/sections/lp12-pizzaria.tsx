import Image from "next/image";
import Lp12Cta from "@/components/sections/lp12-cta";
import { content } from "@/lib/content";

const c = content.natal.pizzaria;

export default function Lp12Pizzaria() {
  return (
    <section aria-labelledby="lp12-pizzaria" className="natal-dark px-4 py-14 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <div>
          <h2
            id="lp12-pizzaria"
            className="font-lp-display text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-lp-ink"
          >
            {c.title}
          </h2>
          <p className="mt-5 text-base leading-[1.6] text-lp-text-muted md:text-lg">{c.text}</p>
        </div>
        <Image
          src={c.logo.src}
          alt={c.logo.alt}
          width={c.logo.width}
          height={c.logo.height}
          sizes="(min-width: 768px) 360px, 220px"
          className="mx-auto h-auto w-[220px] rounded-2xl md:w-full md:max-w-[360px]"
        />
      </div>
      <Lp12Cta id="pizzaria" />
    </section>
  );
}
