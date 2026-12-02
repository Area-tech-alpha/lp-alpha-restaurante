// Fita "NatalAlpha" correndo em loop (só CSS): duas metades iguais, anda -50% e reinicia sem emenda.
const items = Array.from({ length: 8 });

function Half() {
  return (
    <div className="flex shrink-0">
      {items.map((_, i) => (
        <span key={i} className="pr-6">
          <i>Natal</i>
          <b>Alpha</b>
        </span>
      ))}
    </div>
  );
}

export default function NatalPattern() {
  return (
    <div
      aria-hidden="true"
      className="natal-pattern overflow-hidden bg-[#F7EEDF] py-2 text-[28px] text-[#8B1A12] select-none md:text-[36px]"
    >
      <div className="natal-marquee">
        <Half />
        <Half />
      </div>
    </div>
  );
}
