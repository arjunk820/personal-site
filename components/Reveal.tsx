"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  /** Stagger in milliseconds, for siblings revealed together. */
  delay?: number;
  className?: string;
}

/**
 * Fades content up. Anything on screen at load plays a CSS entrance straight
 * from the server HTML; anything below the fold is hidden after mount and
 * revealed on scroll. Content therefore never depends on JavaScript to be
 * visible, and reduced motion skips both paths.
 */
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"initial" | "hidden" | "shown">("initial");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The first callback reports where the element starts; later ones report scrolling.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState((s) => (s === "hidden" ? "shown" : s));
        observer.disconnect();
      } else if (entry.boundingClientRect.top > 0) {
        setState("hidden");
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motion = {
    initial: "motion-safe:animate-fade-up",
    hidden: "translate-y-4 opacity-0 print:translate-y-0 print:opacity-100",
    shown:
      "translate-y-0 opacity-100 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
  }[state];

  return (
    <div
      ref={ref}
      className={`${className} ${motion}`}
      style={
        state === "initial"
          ? { animationDelay: `${delay}ms` }
          : { transitionDelay: state === "shown" ? `${delay}ms` : "0ms" }
      }
    >
      {children}
    </div>
  );
}
