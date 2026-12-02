// Laço de cetim dourado sobre o form da lp-12. Cada peça (loops, caudas, nó) é um
// grupo com classe própria: o CSS balança de leve e, no envio, desfaz o laço (.s1).
// O brilho (.natal-svsheen) fica recortado dentro de cada peça e se move com ela.
const LOOP_L = "M-6 -4 C-30 -62 -120 -96 -134 -50 C-146 -10 -70 14 -6 6 Z";
const LOOP_L_IN = "M-10 -2 C-34 -42 -96 -62 -108 -38 C-116 -16 -64 2 -10 3 Z";
const LOOP_R = "M6 -4 C30 -62 120 -96 134 -50 C146 -10 70 14 6 6 Z";
const LOOP_R_IN = "M10 -2 C34 -42 96 -62 108 -38 C116 -16 64 2 10 3 Z";
const TAIL_L = "M-12 6 C-26 34 -44 62 -66 90 L-46 84 L-40 100 C-18 70 -2 40 8 12 Z";
const TAIL_R = "M12 6 C26 34 44 62 66 90 L46 84 L40 100 C18 70 2 40 -8 12 Z";

const pieces = [
  { cls: "natal-bow-tail-l", d: TAIL_L, fill: "url(#nb-tail)" },
  { cls: "natal-bow-tail-r", d: TAIL_R, fill: "url(#nb-tail)" },
  { cls: "natal-bow-loop-l", d: LOOP_L, inner: LOOP_L_IN, fill: "url(#nb-satin)" },
  { cls: "natal-bow-loop-r", d: LOOP_R, inner: LOOP_R_IN, fill: "url(#nb-satin)" },
];

export default function NatalBow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="-150 -100 300 205" className={className}>
      <defs>
        <linearGradient id="nb-satin" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#7A511F" />
          <stop offset=".18" stopColor="#E9C48B" />
          <stop offset=".34" stopColor="#F6E1B5" />
          <stop offset=".55" stopColor="#C9995A" />
          <stop offset=".75" stopColor="#F3D9A6" />
          <stop offset="1" stopColor="#8E6330" />
        </linearGradient>
        <linearGradient id="nb-tail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9C48B" />
          <stop offset=".5" stopColor="#C9995A" />
          <stop offset="1" stopColor="#8E6330" />
        </linearGradient>
        <linearGradient id="nb-knot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E1B5" />
          <stop offset=".45" stopColor="#C9995A" />
          <stop offset="1" stopColor="#7A511F" />
        </linearGradient>
        <linearGradient id="nb-sheen" x1="0" y1="0" x2="1" y2=".25">
          <stop offset="0" stopColor="#FFF6E4" stopOpacity="0" />
          <stop offset=".5" stopColor="#FFF6E4" stopOpacity=".42" />
          <stop offset="1" stopColor="#FFF6E4" stopOpacity="0" />
        </linearGradient>
        {pieces.map((p) => (
          <clipPath key={p.cls} id={`${p.cls}-clip`}>
            <path d={p.d} />
          </clipPath>
        ))}
      </defs>
      {pieces.map((p) => (
        <g key={p.cls} className={p.cls}>
          <path d={p.d} fill={p.fill} stroke="#6E4A1C" strokeWidth=".9" strokeOpacity=".55" />
          {p.inner && <path d={p.inner} fill="#5E3E18" opacity=".55" />}
          <g clipPath={`url(#${p.cls}-clip)`}>
            <rect className="natal-svsheen" x="-210" y="-100" width="70" height="210" fill="url(#nb-sheen)" />
          </g>
        </g>
      ))}
      <g className="natal-bow-knot">
        <rect x="-17" y="-15" width="34" height="28" rx="9" fill="url(#nb-knot)" stroke="#6E4A1C" strokeWidth=".9" strokeOpacity=".6" />
      </g>
    </svg>
  );
}
