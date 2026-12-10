"use client";

import { useEffect, useRef, useState } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Video en bucle, mudo y sin controles hasta pasar el cursor (o tocarlo en pantallas táctiles).
 * No descarga nada hasta acercarse a la pantalla (está muy abajo en el inicio) y se pausa al salir
 * de ella. Con `prefers-reduced-motion` no se reproduce solo: queda en pausa con controles visibles.
 */
export function FilmVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const [hover, setHover] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reducedMotion()) video.controls = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setNear(true);
          if (video.currentSrc && !reducedMotion()) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Primera vez cerca: ya con la fuente puesta, arranca la reproducción.
  useEffect(() => {
    const video = ref.current;
    if (near && video && visible.current && !reducedMotion()) video.play().catch(() => {});
  }, [near]);

  return (
    <video
      ref={ref}
      // Sin `src` hasta acercarse: antes, el navegador no pide ni un byte del video.
      src={near ? src : undefined}
      loop
      muted
      playsInline
      preload="none"
      controls={hover}
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="aspect-video w-full rounded-[1.1rem] bg-charcoal object-cover sm:rounded-[1.9rem]"
    />
  );
}
