"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video en bucle, mudo y sin controles hasta pasar el cursor (o tocarlo en pantallas táctiles).
 * Con `prefers-reduced-motion` no se reproduce solo: queda en pausa con controles visibles.
 */
export function FilmVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const video = ref.current;
    if (!video) return;
    video.pause();
    video.controls = true;
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      controls={hover}
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="aspect-video w-full rounded-[1.1rem] bg-charcoal object-cover sm:rounded-[1.9rem]"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
