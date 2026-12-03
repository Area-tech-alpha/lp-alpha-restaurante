import BlackFridayCta from "@/components/sections/black-friday-cta";
import Lp12Videos from "@/components/sections/lp12-videos";
import { renderHeadline } from "@/components/sections/lp-hero";

// Depoimentos em vídeo (lp-13): os mesmos 3 vídeos da lp-12, fundo branco, centralizado.
export default function BlackFridayVideos({ title, cta }: { title: string; cta: string }) {
  return (
    <section aria-labelledby="bf-depoimentos" className="bfn-light bg-lp-off px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="bf-depoimentos"
          className="mx-auto max-w-[820px] text-center font-lp-display text-[clamp(1.7rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-lp-ink"
        >
          {renderHeadline(title)}
        </h2>
        <Lp12Videos />
      </div>
      <BlackFridayCta id="depoimentos">{cta}</BlackFridayCta>
    </section>
  );
}
