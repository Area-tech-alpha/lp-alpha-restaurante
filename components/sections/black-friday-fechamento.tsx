import BlackFridayCta from "@/components/sections/black-friday-cta";
import { renderHeadline } from "@/components/sections/lp-hero";
import { NatalBola, NatalFita } from "@/components/ui/natal-ornament";
import { content } from "@/lib/content";

type Fechamento = { title: string; cta: string; text?: string; paragraphs?: readonly string[] };

// natal (lp-13): fita entrando pela esquerda e bola pendurada à direita, só no desktop.
export default function BlackFridayFechamento({
  c = content.blackFriday.fechamento,
  natal = false,
}: {
  c?: Fechamento;
  natal?: boolean;
}) {
  return (
    <section
      aria-labelledby="bf-fechamento"
      className={`border-t-4 border-lp-gold-2 bg-lp-panel px-4 py-16 sm:px-6 md:py-24${natal ? " relative overflow-hidden" : ""}`}
    >
      {natal && (
        <>
          <NatalFita className="bfn-fita" src="/lp-13/fita-dourada-alpha.webp" />
          <NatalBola className="bfn-bola" src="/lp-13/bola-veludo-preta.webp" sizes="180px" />
        </>
      )}
      <div className={`mx-auto max-w-[820px] text-center${natal ? " relative z-[2]" : ""}`}>
        <h2
          id="bf-fechamento"
          className="font-lp-display text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.15] font-semibold text-lp-ink"
        >
          {natal ? renderHeadline(c.title) : c.title}
        </h2>
        {c.text && <p className="mt-5 text-base leading-[1.65] text-lp-text-muted">{c.text}</p>}
        {c.paragraphs?.map((p) => (
          <p key={p} className="mt-5 text-base leading-[1.65] text-lp-text-muted">
            {p}
          </p>
        ))}
      </div>
      <BlackFridayCta id="fechamento">{c.cta}</BlackFridayCta>
    </section>
  );
}
