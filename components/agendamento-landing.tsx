import { FaqJsonLd } from "@/components/json-ld";
import AgendamentoHero, { AgendamentoPolaroids } from "@/components/sections/agendamento-hero";
import Marquee from "@/components/sections/marquee";
import AgendamentoForm from "@/components/sections/agendamento-form";
import Testimonials from "@/components/sections/testimonials";
import Entregaveis from "@/components/sections/entregaveis";
import Faq from "@/components/sections/faq";
import Footer from "@/components/sections/footer";
import Tracker from "@/components/analytics/tracker";
import Clarity from "@/components/analytics/clarity";
import StickyCta from "@/components/ui/sticky-cta";
import { content } from "@/lib/content";
import type { Theme } from "@/lib/variants";

const lp = content.agendamento;

// Composição das variações com layout "agendamento" (estrutura da LP da Laquila).
export default function AgendamentoLanding({
  variant,
  theme,
  headline,
  faqItems,
}: {
  variant: string;
  theme: Theme;
  headline: string;
  faqItems: readonly { question: string; answer: string }[];
}) {
  return (
    <div data-theme={theme} className="bg-lp-off">
      <main>
        <Tracker variant={variant} />
        <Clarity />
        <StickyCta label={lp.hero.cta} />
        {/* Celular: hero → form → polaroids → faixa → passos (order). Desktop: blocos
            na ordem do DOM, como antes. */}
        <div className="flex flex-col bg-lp-hero-bg lg:block lg:bg-transparent">
          <AgendamentoHero headline={headline} className="order-1 max-lg:pb-10" />
          <AgendamentoPolaroids className="order-3 px-6 pb-12" />
          <div className="order-4">
            <Marquee items={lp.marquee} />
          </div>
          <AgendamentoForm variant={variant} />
        </div>
        <Testimonials
          layout="carousel"
          sectionLabel={lp.testimonials.sectionLabel}
          title={lp.testimonials.title}
        />
        <Entregaveis
          layout="carousel"
          showRoi={false}
          sectionLabel={lp.oQueFazemos.sectionLabel}
          title={lp.oQueFazemos.title}
        />
        <Faq items={faqItems} />
        <FaqJsonLd items={faqItems} />
      </main>
      <Footer />
    </div>
  );
}
