"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/lib/css";
import styles from "./Reveal.module.css";

/**
 * A figure that rises into place once it is properly in view, then stays. Until then it shows nothing rather than a
 * half-played frame; with reduced motion, or without script, it is simply there.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Anything already on screen when the page opens stays put; only what is scrolled to plays.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    element.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className={cx(styles.reveal, className)}>
      {children}
    </figure>
  );
}
