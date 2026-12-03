import BlackFridayCta from "@/components/sections/black-friday-cta";
import { renderHeadline } from "@/components/sections/lp-hero";
import AlphaMark from "@/components/ui/alpha-mark";

// Seção de título + texto + CTA no visual da lp-11 (lp-13). tone "light" = fundo branco
// (tokens --lp-* trocados em .bfn-light); "split" = título à esquerda e texto à direita.
export default function BlackFridayTexto({
  id,
  title,
  paragraphs,
  cta,
  tone,
  layout,
  mark = false,
}: {
  id: string;
  title: string;
  paragraphs: readonly string[];
  cta: string;
  tone: "light" | "dark";
  layout: "split" | "center";
  mark?: boolean;
}) {
  const split = layout === "split";
  return (
    <section
      aria-labelledby={`bf-${id}`}
      className={`relative overflow-hidden bg-lp-off px-4 py-16 sm:px-6 md:py-24 ${tone === "light" ? "bfn-light" : ""}`}
    >
      {mark && <AlphaMark className="bfn-mark" />}
      <div
        className={`relative z-[1] mx-auto ${
          split ? "grid max-w-[1180px] grid-cols-1 gap-6 md:grid-cols-2 md:gap-14" : "max-w-[820px] text-center"
        }`}
      >
        <h2
          id={`bf-${id}`}
          className="font-lp-display text-[clamp(1.7rem,3.6vw,2.5rem)] leading-[1.15] font-semibold text-lp-ink"
        >
          {renderHeadline(title)}
        </h2>
        <div>
          {paragraphs.map((p, i) => (
            <p key={p} className={`${i === 0 ? (split ? "" : "mt-5") : "mt-4"} text-base leading-[1.6] text-lp-text-muted`}>
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className="relative z-[1]">
        <BlackFridayCta id={id}>{cta}</BlackFridayCta>
      </div>
    </section>
  );
}
