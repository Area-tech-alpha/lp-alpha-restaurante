"use client";

import { useState } from "react";
import { VideoCard } from "@/components/ui/video-card";
import { content } from "@/lib/content";

// Mesmos vídeos do carrossel das outras LPs. Celular: carrossel com scroll-snap;
// desktop: grade de 3. Só um tocando por vez (abrir um fecha o anterior).
// Sem selos nem legendas (não estão na copy); o nome segue no alt/aria-label.
export default function Lp12Videos() {
  const [active, setActive] = useState<string | null>(null);

  return (
    // --lp-ink escuro só aqui: selo e ícone de play do VideoCard ficam legíveis no tema escuro.
    <ul className="natal-videos -mx-4 [--lp-ink:#0A0A0A] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
      {content.testimonials.videos.map((v) => (
        <li key={v.videoId} className="w-[78%] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none">
          <VideoCard
            tall
            videoId={v.videoId}
            name={v.name}
            role={v.role}
            active={active === null ? undefined : active === v.videoId}
            onPlay={() => setActive(v.videoId)}
          />
        </li>
      ))}
    </ul>
  );
}
