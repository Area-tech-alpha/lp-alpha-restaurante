import NatalBrandLogo from "@/components/ui/natal-brand-logo";
import { content } from "@/lib/content";

// Rodapé bordô da lp-12 com a marca NatalAlpha.
export default function Lp12Footer({ brand = "natal" }: { brand?: "natal" | "alpha" }) {
  return (
    <footer aria-label="Rodapé" className="natal-burgundy px-6 py-12 text-center">
      <NatalBrandLogo brand={brand} where="footer" />
      <p className="mt-4 text-[12px] text-[var(--natal-cream-soft)]">
        {new Date().getFullYear()} © {content.footer.copyright}
      </p>
    </footer>
  );
}
