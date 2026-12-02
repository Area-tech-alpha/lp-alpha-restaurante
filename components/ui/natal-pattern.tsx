// Fita de cetim "NatalAlpha" correndo em loop (só CSS): duas metades iguais, anda
// -50% e reinicia sem emenda. Levemente inclinada, sobrepondo o fim do hero.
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
          <svg width="14" height="14" viewBox="0 0 20 20" focusable="false">
            <path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function NatalPattern() {
  return (
    <div aria-hidden="true" className="natal-ribbon-wrap select-none">
      <div className="natal-ribbon natal-satin-h">
        <div className="natal-marquee">
          <Half />
          <Half />
        </div>
        <span className="natal-sheen" />
      </div>
    </div>
  );
}
