import type { ReactNode } from "react";

// Marcadores de visual do content.natal (não fazem parte do texto):
// *trecho* separa a oferta do H1; _trecho_ → `em` (itálico).
function italics(text: string, emClass: string, key: string): ReactNode[] {
  return text.split("_").map((part, i) =>
    i % 2 === 1 ? (
      <em key={`${key}-${i}`} className={emClass}>
        {part}
      </em>
    ) : (
      part
    )
  );
}

export function splitMarked(text: string) {
  const [before = "", marked = "", after = ""] = text.split("*");
  return { before, marked, after };
}


export function renderItalics(text: string, emClass = "italic") {
  return italics(text, emClass, "t");
}
