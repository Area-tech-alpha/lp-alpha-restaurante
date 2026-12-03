import Image from "next/image";
import ScrollFade from "@/components/ui/scroll-fade";

// Ornamentos decorativos da lp-12 (alt="", aria-hidden, sem clique). Posição e
// tamanho vêm da className de cada uso em globals.css; nunca ficam sobre texto.

const FITA = { src: "/lp-12/fita-champagne.webp", width: 838, height: 1365 };

// Fita de cetim: aparece no scroll, ondula de leve e recebe um brilho lento
// recortado no formato do próprio PNG (mask-image com a mesma URL da imagem;
// por isso `unoptimized`, para o navegador baixar o arquivo uma vez só).
export function NatalFita({ className, src = FITA.src }: { className: string; src?: string }) {
  return (
    <div aria-hidden="true" className={`natal-fita ${className}`}>
      <ScrollFade className="natal-fita-reveal">
        <div className="natal-fita-wave">
          <Image src={src} alt="" width={FITA.width} height={FITA.height} unoptimized />
          <span className="natal-fita-sheen" style={{ "--natal-mask": `url(${src})` } as React.CSSProperties} />
        </div>
      </ScrollFade>
    </div>
  );
}

// Bola de veludo pendurada por um fio: o conjunto balança a partir do topo.
export function NatalBola({
  className,
  src = "/lp-12/bola-veludo-vermelha.webp",
  sizes = "(min-width: 1280px) 200px, 100px",
}: {
  className: string;
  src?: string;
  sizes?: string;
}) {
  return (
    <div aria-hidden="true" className={`natal-bola ${className}`}>
      <span className="natal-bola-fio" />
      <Image src={src} alt="" width={852} height={1125} sizes={sizes} />
    </div>
  );
}

// Objeto principal de uma seção (presente, laço), com flutuação sutil.
export function NatalObject({
  src,
  width,
  height,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  width: number;
  height: number;
  sizes: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`natal-object ${className}`}>
      <Image src={src} alt="" width={width} height={height} sizes={sizes} priority={priority} />
    </div>
  );
}
