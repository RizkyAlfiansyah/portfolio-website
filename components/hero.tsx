"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Hero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current!;
    let visible = false;
    function sync() {
      hero.toggleAttribute("data-animate", visible && !document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section ref={ref} className="hero band-cream section-bg flex items-center">
      {children}
    </section>
  );
}
