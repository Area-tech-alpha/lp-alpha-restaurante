// Faixa de cetim "NatalAlpha ✦" reta, de borda a borda, correndo em loop (só CSS):
// duas metades iguais, anda -50% e reinicia sem salto. Decorativa.
const items = Array.from({ length: 10 });

function Half() {
  return (
    <div className="flex shrink-0">
      {items.map((_, i) => (
        <span key={i} className="inline-flex items-center gap-[22px] pr-[22px]">
          <span>
            <i>Natal</i>
            <b>Alpha</b>
          </span>
          <span className="text-[0.7em]">✦</span>
        </span>
      ))}
    </div>
  );
}

// reverse: anda para a direita (mesma velocidade), para alternar entre divisórias.
export default function NatalPattern({ reverse = false }: { reverse?: boolean }) {
  return (
    <div aria-hidden="true" className="natal-ribbon natal-satin-h select-none">
      <div className={`natal-marquee${reverse ? " natal-marquee-reverse" : ""}`}>
        <Half />
        <Half />
      </div>
    </div>
  );
}
