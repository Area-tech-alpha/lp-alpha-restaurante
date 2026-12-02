import LpCtaButton from "@/components/ui/lp-cta-button";
import { content } from "@/lib/content";

// CTA único da lp-12: todo botão rola até o form da primeira dobra e foca o primeiro campo.
export default function Lp12Cta({ id }: { id: string }) {
  return (
    <div className="mt-8 flex justify-center md:mt-10">
      <LpCtaButton
        href="#formulario"
        focusId="nome"
        data-cta={`lp12-${id}`}
        className="w-full px-4 sm:max-w-[460px] text-center text-[14px] whitespace-nowrap uppercase sm:w-auto sm:px-[30px] sm:text-[15.5px]"
      >
        {content.natal.cta}
      </LpCtaButton>
    </div>
  );
}
