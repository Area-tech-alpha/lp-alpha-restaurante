import Image from "next/image";
import { Check } from "lucide-react";
import LeadForm from "@/components/lead-form";
import { content } from "@/lib/content";

const { hero, cta, logo } = content.natal;

// Faturamento do maior para o menor, como na lp-11.
const fields = {
  faturamento: { options: [...content.form.fields.faturamento.options].reverse() },
};

// Celular: título → H2 → form → "Você ainda leva" (depois do form, para ele caber na primeira tela).
// Desktop: título, H2 e bônus à esquerda; form à direita.
export default function Lp12Hero({ variant }: { variant: string }) {
  return (
    <section
      aria-labelledby="lp12-titulo"
      className="natal-red relative overflow-hidden px-4 pt-3 pb-14 sm:px-6 md:pt-14 md:pb-20"
    >
      <div
        aria-hidden="true"
        className="natal-pattern natal-pattern-v pointer-events-none absolute inset-y-0 right-0 hidden overflow-hidden text-[120px] text-lp-gold-1 opacity-[.07] select-none md:flex"
      >
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i}>
            <i>Natal</i>
            <b>Alpha </b>
            <i>Natal</i>
            <b>Alpha</b>
          </span>
        ))}
      </div>
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-3 sm:gap-5 md:grid-cols-[1.1fr_1fr] md:gap-x-14 md:gap-y-8">
        <div className="md:col-start-1 md:row-start-1 md:self-end">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            priority
            sizes="(min-width: 768px) 320px, 180px"
            className="mb-2 h-auto w-[180px] md:mb-6 md:w-[320px]"
          />
          <h1
            id="lp12-titulo"
            className="font-lp-display text-[21px] leading-[1.15] font-semibold text-lp-gold-1 sm:text-[32px] md:text-[clamp(2.2rem,3.2vw,3.3rem)] md:leading-[1.1]"
          >
            {hero.title}
          </h1>
          <h2 className="mt-2 max-w-[560px] text-[14px] leading-[1.4] sm:mt-3 sm:text-[15px] sm:leading-[1.45] font-normal text-lp-text-muted md:mt-5 md:text-[19px]">
            {hero.subtitle}
          </h2>
        </div>

        <div
          id="formulario"
          data-section="form"
          className="scroll-mt-28 rounded-[22px] border border-lp-border-gold bg-lp-white p-3 sm:p-[26px] md:col-start-2 md:row-span-2 md:row-start-1 md:self-center"
        >
          <LeadForm variant={variant} fields={fields} submitLabel={cta} />
        </div>

        <div className="md:col-start-1 md:row-start-2 md:self-start">
          <h3 className="font-lp-heading text-xs font-bold tracking-[.08em] text-lp-gold-2 uppercase md:text-sm">
            {hero.bonusTitle}
          </h3>
          <ul className="mt-2 flex flex-col gap-2 md:mt-3 md:gap-3">
            {hero.bonus.map((b) => (
              <li
                key={b}
                className="flex gap-2 rounded-xl border border-lp-border bg-lp-white px-3 py-2.5 text-[14px] leading-[1.4] text-lp-ink md:gap-3 md:rounded-2xl md:p-4 md:text-[15px] md:leading-[1.45]"
              >
                <Check aria-hidden="true" className="mt-px h-4 w-4 shrink-0 text-lp-gold-2 md:mt-0.5 md:h-5 md:w-5" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
