import Image from "next/image";
import { content } from "@/lib/content";

// Rodapé bordô da lp-12 com a marca NatalAlpha.
export default function Lp12Footer() {
  return (
    <footer aria-label="Rodapé" className="natal-burgundy px-6 py-12 text-center">
      <Image
        src="/lp-12/logo-natalalpha-creme.webp"
        alt="Natal Alpha"
        width={640}
        height={132}
        sizes="150px"
        className="mx-auto h-auto w-[150px]"
      />
      <p className="mt-4 text-[12px] text-[var(--natal-cream-soft)]">
        {new Date().getFullYear()} © {content.footer.copyright}
      </p>
    </footer>
  );
}
