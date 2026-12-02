import { Check } from "lucide-react";
import NatalGift from "@/components/ui/natal-gift";
import NatalGiftBox from "@/components/ui/natal-gift-box";
import { content } from "@/lib/content";

const { hero, cta } = content.natal;

// Faturamento do maior para o menor, como na lp-11.
const fields = {
  faturamento: { options: [...content.form.fields.faturamento.options].reverse() },
};

// *trecho* do título vai em dourado itálico.
function renderTitle(text: string) {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <em key={i} className="font-semibold text-[var(--natal-gold)] italic">
        {part}
      </em>
    ) : (
      part
    )
  );
}

// Celular: marca → H1 → H2 → form (presente) → "Você ainda leva".
// Desktop (lg+): marca, títulos e bônus à esquerda; form à direita.
export default function Lp12Hero({ variant }: { variant: string }) {
  return (
    <section
      aria-labelledby="lp12-titulo"
      className="natal-red relative overflow-hidden px-5 pt-4 pb-16 sm:px-8 lg:pt-14 lg:pb-[120px]"
    >
      <NatalGiftBox />
      <div className="relative z-[2] mx-auto grid max-w-[1280px] grid-cols-1 gap-3.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-x-[72px]">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="natal-wordmark text-[26px] text-[var(--natal-cream)] lg:text-[34px]">
            <i>Natal</i> <b>Alpha</b>
          </p>
          <h1
            id="lp12-titulo"
            className="mt-3.5 font-lp-display text-[24px] leading-[1.2] font-bold tracking-[-0.01em] text-[var(--natal-cream)] lg:mt-12 lg:text-[clamp(30px,3.4vw,48px)] lg:leading-[1.14]"
          >
            {renderTitle(hero.title)}
          </h1>
          <h2 className="mt-3.5 max-w-[640px] text-[15px] leading-[1.5] font-normal text-[var(--natal-cream-soft)] lg:mt-6 lg:text-[19px] lg:leading-[1.6]">
            {hero.subtitle}
          </h2>
        </div>

        <div className="mt-1 w-full justify-self-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:max-w-[460px]">
          <NatalGift variant={variant} fields={fields} submitLabel={cta} />
        </div>

        <div className="mt-6 lg:col-start-1 lg:row-start-2 lg:mt-12 lg:border-t lg:border-[rgba(201,153,90,0.35)] lg:pt-9">
          <h3 className="natal-eyebrow">{hero.bonusTitle}</h3>
          <ul className="mt-4 flex flex-col gap-3.5">
            {hero.bonus.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-[15px] leading-[1.5] text-[var(--natal-cream)] lg:text-[17px]"
              >
                <Check aria-hidden="true" className="mt-0.5 h-[22px] w-[22px] shrink-0 text-[var(--natal-gold)]" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
