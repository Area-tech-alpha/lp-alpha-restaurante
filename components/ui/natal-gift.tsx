import LeadForm from "@/components/lead-form";
import NatalBow from "@/components/ui/natal-bow";
import { content } from "@/lib/content";

type FieldsProp = NonNullable<Parameters<typeof LeadForm>[0]>["fields"];

const { obrigado } = content;

// Form da lp-12 embrulhado como presente. Fitas e laço são enfeites (aria-hidden,
// pointer-events:none) e nunca ficam por cima de rótulo, campo ou botão.
// O desembrulho (.s1–.s4 em globals.css, com o cartão .natal-inside) está pronto,
// mas sem gatilho: o lead-form compartilhado redireciona sozinho no sucesso e não
// expõe esse momento. Para ligar, o form precisa avisar o sucesso antes de navegar.
export default function NatalGift({
  variant,
  fields,
  submitLabel,
}: {
  variant: string;
  fields?: FieldsProp;
  submitLabel: string;
}) {
  return (
    <div className="natal-gift">
      <div aria-hidden="true" className="natal-vband">
        <span className="natal-sheen natal-sheen-v" />
      </div>
      <div className="natal-gift-box">
        <div id="formulario" data-section="form" className="natal-form natal-cover scroll-mt-28">
          <LeadForm variant={variant} fields={fields} submitLabel={submitLabel} />
        </div>
        <div className="natal-inside">
          <p className="natal-wordmark text-[30px] text-[#5A0509] md:text-[36px]">
            <i>Natal</i> <b>Alpha</b>
          </p>
          <span aria-hidden="true" className="natal-divider" />
          <p className="font-lp-display text-[24px] leading-[1.2] font-bold text-[#5A0509] md:text-[30px]">
            {obrigado.title} {obrigado.titleAccent}
          </p>
          <p className="text-[15px] leading-[1.6] text-[#4A2A2A] md:text-[17px]">{obrigado.text}</p>
        </div>
      </div>
      <div aria-hidden="true" className="natal-hband">
        <span className="natal-sheen" />
      </div>
      <NatalBow className="natal-bow" />
    </div>
  );
}
