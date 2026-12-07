import Image from "next/image";
import LpCtaButton from "@/components/ui/lp-cta-button";
import { renderHeadline } from "@/components/sections/lp-hero";
import { content } from "@/lib/content";

type Polaroid = { src: string; width: number; height: number; alt: string; featured?: boolean };

const { hero } = content.agendamento;
const polaroids: readonly Polaroid[] = hero.polaroids;
// Foto em destaque opcional (featured: true no content): grande e com priority.
const featured = polaroids.find((p) => p.featured);
const others = polaroids.filter((p) => !p.featured);

function FeaturedPhoto({ photo, priority }: { photo: Polaroid; priority: boolean }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      priority={priority}
      sizes="(min-width: 1024px) 600px, 100vw"
      className="fade-in-load h-auto w-full [animation-delay:100ms]"
    />
  );
}

// Polaroids do celular (<1024px), abaixo do form: destaque (se houver) e as menores
// lado a lado, com a fita e a rotação que já vêm no próprio arquivo.
export function AgendamentoPolaroids({ className = "" }: { className?: string }) {
  if (polaroids.length === 0) return null;
  return (
    <div className={`mx-auto w-full max-w-[560px] lg:hidden ${className}`}>
      {featured && <FeaturedPhoto photo={featured} priority={false} />}
      {/* Margem negativa compensa o vão das polaroids rotacionadas; as molduras não se tocam. */}
      <div className={`${featured ? "-mt-[4%] " : ""}grid grid-cols-2 items-start gap-1`}>
        {others.map((polaroid, i) => (
          <Image
            key={polaroid.src}
            src={polaroid.src}
            alt={polaroid.alt}
            width={polaroid.width}
            height={polaroid.height}
            sizes="50vw"
            className={`h-auto w-full ${i === 0 ? "translate-x-[4%]" : "-translate-x-[4%]"}`}
          />
        ))}
      </div>
    </div>
  );
}

// Desktop: sem foto em destaque, o texto fica centralizado numa coluna; com destaque,
// texto à esquerda e foto à direita. As polaroids menores aparecem só no celular.
export default function AgendamentoHero({ headline, className = "" }: { headline: string; className?: string }) {
  return (
    <section
      id="hero"
      aria-label="Hero"
      data-section="hero"
      className={`relative overflow-hidden bg-lp-hero-bg px-6 pt-8 pb-14 md:pt-10 md:pb-20 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,rgba(255,183,3,0.16),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <a
          href="https://assessorialpha.com"
          className={`mb-10 block w-fit max-md:mx-auto md:mb-14 ${featured ? "" : "lg:mx-auto"}`}
        >
          <Image
            src="/logo-alpha-header.png"
            alt={content.hero.logoAlt}
            width={260}
            height={84}
            priority
            className="h-8 w-auto brightness-0 invert"
          />
        </a>

        <div className={`grid grid-cols-1 items-center gap-10 ${featured ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
          <div
            className={`fade-in-load text-center ${featured ? "lg:text-left" : "mx-auto max-w-[820px]"}`}
          >
            <h1 className="font-lp-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08] font-semibold text-lp-ink uppercase">
              {renderHeadline(headline)}
            </h1>
            <p className={`mx-auto mt-5 max-w-[560px] text-[17px] leading-relaxed text-lp-text-muted ${featured ? "lg:mx-0" : ""}`}>
              {hero.subtitle}
            </p>
            <LpCtaButton data-cta="hero-cta" className="mt-8">
              {hero.cta}
            </LpCtaButton>
          </div>

          {featured && (
            <div className="mx-auto hidden w-full max-w-[600px] lg:block">
              <FeaturedPhoto photo={featured} priority />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
