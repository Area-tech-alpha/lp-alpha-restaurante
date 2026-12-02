import LpCtaButton from "@/components/ui/lp-cta-button";
import { content } from "@/lib/content";

// CTA único da lp-12: todo botão rola até o form da primeira dobra e foca o primeiro campo.
export default function Lp12Cta({ id, align = "center" }: { id: string; align?: "center" | "left" }) {
  return (
    <div className={`mt-8 flex justify-center md:mt-10 ${align === "left" ? "md:justify-start" : ""}`}>
      <LpCtaButton
        href="#formulario"
        focusId="nome"
        data-cta={`lp12-${id}`}
        className="natal-cta min-h-[56px] w-full px-4 text-center text-[14px] uppercase sm:whitespace-nowrap sm:text-[15px] sm:w-auto sm:px-9 md:min-h-[60px] md:text-[16px]"
      >
        {content.natal.cta}
      </LpCtaButton>
    </div>
  );
}
