import type { ReactNode } from "react";

// Marcadores de visual do content.natal (não fazem parte do texto):
// *trecho* → `strong` (destaque) e, dentro dele, _trecho_ → `em` (itálico).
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

export function renderMarked(text: string, strongClass: string, emClass = "italic") {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={strongClass}>
        {italics(part, emClass, String(i))}
      </strong>
    ) : (
      part
    )
  );
}

export function renderItalics(text: string, emClass = "italic") {
  return italics(text, emClass, "t");
}
