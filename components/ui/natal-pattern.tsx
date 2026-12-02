// Faixa decorativa com "NatalAlpha" repetido, como o lado direito da identidade.
export default function NatalPattern() {
  return (
    <div
      aria-hidden="true"
      className="natal-pattern overflow-hidden bg-[#FCEED9] py-2 text-[28px] text-[#8B000A] select-none md:text-[36px]"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className="mr-6">
          <i>Natal</i>
          <b>Alpha</b>
        </span>
      ))}
    </div>
  );
}
