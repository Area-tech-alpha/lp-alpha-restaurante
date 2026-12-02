import LeadForm from "@/components/lead-form";
import { content } from "@/lib/content";

type FieldsProp = NonNullable<Parameters<typeof LeadForm>[0]>["fields"];

const { obrigado } = content;

// Card creme do form com o cartão de obrigado por trás. O desembrulho (.s1 presente
// da dobra some, .s4 capa gira e mostra .natal-inside; classes em .natal-hero) está
// pronto em globals.css, mas sem gatilho: o lead-form compartilhado redireciona
// sozinho no sucesso e não expõe esse momento. Para ligar, o form precisa avisar.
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
      <div id="formulario" data-section="form" className="natal-form natal-cover scroll-mt-28">
        <LeadForm variant={variant} fields={fields} submitLabel={submitLabel} />
      </div>
      <div className="natal-inside">
        <p className="font-lp-display text-[26px] leading-[1.2] font-bold text-[var(--natal-wine)] lg:text-[30px]">
          {obrigado.title} {obrigado.titleAccent}
        </p>
        <span aria-hidden="true" className="natal-divider" />
        <p className="text-[15px] leading-[1.6] text-[#3A1410] lg:text-[16px]">{obrigado.text}</p>
      </div>
    </div>
  );
}
