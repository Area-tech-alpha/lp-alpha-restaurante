import Lp12Cta from "@/components/sections/lp12-cta";
import { content } from "@/lib/content";

const c = content.natal.depoimentos;

// Só vídeos reais (lib/content.ts). Sem nenhum, a seção não aparece.
export default function Lp12Depoimentos() {
  if (c.items.length === 0) return null;

  return (
    <section aria-labelledby="lp12-depoimentos" className="bg-lp-panel px-4 py-14 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="lp12-depoimentos"
          className="text-center font-lp-display text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-lp-ink"
        >
          {c.title}
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {c.items.map((d) => (
            <li key={d.src} className="overflow-hidden rounded-2xl border border-lp-border bg-lp-off">
              <video
                src={d.src}
                poster={d.poster}
                controls
                playsInline
                preload="none"
                className="aspect-[9/16] w-full bg-black object-cover"
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-lp-gold-2">{d.nome}</p>
                <p className="text-[13px] text-lp-text-dim">{d.restaurante}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Lp12Cta id="depoimentos" />
    </section>
  );
}
