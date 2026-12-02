// Filete dourado com losango, acima dos títulos das seções claras.
export default function NatalDivider({ align = "center" }: { align?: "center" | "left" }) {
  return (
    <div
      aria-hidden="true"
      className={`mb-[22px] flex items-center gap-2.5 ${align === "center" ? "justify-center" : "justify-start"}`}
    >
      <span className="h-px w-14 bg-[var(--natal-champagne)]" />
      <span className="h-[7px] w-[7px] rotate-45 border border-[var(--natal-champagne)]" />
      <span className="h-px w-14 bg-[var(--natal-champagne)]" />
    </div>
  );
}
