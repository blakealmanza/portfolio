"use client";

import { useEffect, useRef } from "react";

/** A silent loop that plays only while it is on screen. With reduced motion it stays on its poster. */
export function LoopVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      // Play can be refused, for example in low-power mode; the poster is then what shows.
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className}>
      <video ref={ref} src={src} poster={poster} aria-label={label} width={2926} height={1672} muted loop playsInline preload="none" />
    </div>
  );
}
