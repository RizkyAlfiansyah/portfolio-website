"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Progressive scroll reveal wrapper.
 * Renders fully visible in SSR / JS-off / reduced-motion; arms only elements below the fold on mount.
 */
export function BlurFade({ children, className, delay = 0 }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    el.classList.add("reveal-hidden");

    let rafId = 0;
    const show = () => {
      el.classList.remove("reveal-hidden");
      el.classList.add("reveal-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.98) {
            show();
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) {
          show();
          observer.disconnect();
          window.removeEventListener("scroll", onScroll);
        }
      });
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
