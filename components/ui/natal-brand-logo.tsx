import Image from "next/image";

// Marca da lp-12 (variants.brandLogo). "alpha" usa o logo claro da Alpha (branco +
// laranja, legível no vermelho), na mesma altura visual do NatalAlpha.
export default function NatalBrandLogo({
  brand,
  where,
}: {
  brand: "natal" | "alpha";
  where: "hero" | "footer";
}) {
  const hero = where === "hero";
  if (brand === "alpha") {
    return (
      <Image
        src="/logo-footer.svg"
        alt="Assessoria Alpha"
        width={195}
        height={53}
        priority={hero}
        className={hero ? "h-[34px] w-auto" : "mx-auto h-[31px] w-auto"}
      />
    );
  }
  return (
    <Image
      src="/lp-12/logo-natalalpha-creme.webp"
      alt="Natal Alpha"
      width={640}
      height={132}
      priority={hero}
      sizes={hero ? "164px" : "150px"}
      className={hero ? "h-auto w-[164px]" : "mx-auto h-auto w-[150px]"}
    />
  );
}
