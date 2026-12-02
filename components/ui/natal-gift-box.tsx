// Caixa de presente decorativa no canto inferior direito do hero (só telas largas,
// atrás do form). Pura decoração: aria-hidden e sem eventos.
export default function NatalGiftBox() {
  return (
    <div aria-hidden="true" className="natal-giftbox">
      <svg viewBox="0 0 360 390" focusable="false">
        <defs>
          <radialGradient id="gb-front" cx=".35" cy=".3" r=".9">
            <stop offset="0" stopColor="#B3161D" />
            <stop offset=".55" stopColor="#7A080E" />
            <stop offset="1" stopColor="#3A0205" />
          </radialGradient>
          <linearGradient id="gb-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5A050A" />
            <stop offset="1" stopColor="#2E0103" />
          </linearGradient>
          <linearGradient id="gb-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7A511F" />
            <stop offset=".18" stopColor="#E9C48B" />
            <stop offset=".34" stopColor="#F6E1B5" />
            <stop offset=".55" stopColor="#C9995A" />
            <stop offset=".75" stopColor="#F3D9A6" />
            <stop offset="1" stopColor="#8E6330" />
          </linearGradient>
        </defs>
        <ellipse cx="190" cy="372" rx="170" ry="16" fill="#140001" opacity=".5" />
        <path d="M40 190H250V368H40Z" fill="url(#gb-front)" />
        <path d="M250 190L322 162V334L250 368Z" fill="url(#gb-side)" />
        <path d="M127 190H163V368H127Z" fill="url(#gb-band)" />
        <path d="M278 179L300 170V343L278 354Z" fill="#8E6330" />
        <path d="M28 146H262V198H28Z" fill="url(#gb-front)" />
        <path d="M262 146L334 118V170L262 198Z" fill="url(#gb-side)" />
        <path d="M28 146L100 118H334L262 146Z" fill="#9E1A20" />
        <path d="M123 146H167V198H123Z" fill="url(#gb-band)" />
        <path d="M281 138L305 129V181L281 190Z" fill="#8E6330" />
        <path d="M123 146L195 118H239L167 146Z" fill="#D9B072" />
        <path d="M60 136L284 136L304 128L80 128Z" fill="#D9B072" />
      </svg>
    </div>
  );
}
