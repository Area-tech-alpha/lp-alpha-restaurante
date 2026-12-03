"use client";

import { useCallback, useSyncExternalStore } from "react";
import CountdownBar from "@/components/ui/countdown-bar";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

// Barra da lp-12: antes de visibleFrom mostra só o chapéu. A página é SSG, então a
// decisão é no client; o SSR sai no modo "só chapéu" e a altura é a mesma nos dois
// modos (ver .natal-timer-chapeu no CSS), sem layout shift.
export default function NatalCountdown({
  label,
  endsAt,
  visibleFrom,
}: {
  label: string;
  endsAt?: string;
  visibleFrom?: string;
}) {
  const getSnapshot = useCallback(
    () => !visibleFrom || Date.now() >= Date.parse(visibleFrom),
    [visibleFrom],
  );
  const showNumbers = useSyncExternalStore(subscribe, getSnapshot, () => !visibleFrom);

  return (
    <div className={showNumbers ? "contents" : "natal-timer-chapeu contents"}>
      <CountdownBar label={label} endsAt={endsAt} />
    </div>
  );
}
