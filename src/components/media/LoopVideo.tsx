"use client";

import type { StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

/** A silent loop that plays only while it is on screen. With reduced motion it stays on its poster, which is the same size as the video. */
export function LoopVideo({ src, poster, label, className }: { src: string; poster: StaticImageData; label: string; className?: string }) {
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
      <video ref={ref} src={src} poster={poster.src} aria-label={label} width={poster.width} height={poster.height} muted loop playsInline preload="none" />
    </div>
  );
}
