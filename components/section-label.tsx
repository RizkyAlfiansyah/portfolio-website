"use client";

import { useEffect, useRef } from "react";
import { LabelSticker } from "./stickers";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  number: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Hand-drawn orange sticker label (.lbl) that wipes in via clip-path when entering the viewport.
 * SSR and reduced-motion render fully visible; JS progressively arms labels below the fold.
 */
export function SectionLabel({ number, children, className }: SectionLabelProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-drawn");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      el.classList.add("is-drawn");
      return;
    }

    el.classList.add("is-armed");

    let rafId = 0;
    const draw = () => {
      el.classList.remove("is-armed");
      el.classList.add("is-drawn");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            draw();
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const current = el.getBoundingClientRect();
        if (current.top <= window.innerHeight * 0.96) {
          draw();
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
    <p ref={ref} className={cn("lbl", className)}>
      <span className="mr-1.5">{number} /</span>
      <span>{children}</span>
      <LabelSticker number={number} />
    </p>
  );
}

interface RevealHeadingProps {
  children: string;
  className?: string;
  as?: "h2" | "h3";
}

/**
 * Display heading with word-by-word slide-up entrance.
 * SSR and reduced-motion render fully visible with zero hidden text.
 */
export function RevealHeading({ children, className, as = "h2" }: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = children.trim().split(/\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("rh-in");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      el.classList.add("rh-in");
      return;
    }

    el.classList.add("rh-armed");

    let rafId = 0;
    const reveal = () => {
      el.classList.remove("rh-armed");
      el.classList.add("rh-in");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            reveal();
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            break;
          }
        }
      },
      { threshold: 0.05 }
    );

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
          reveal();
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

  const Tag = as;

  return (
    <Tag ref={ref} className={cn("rh-heading", className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="rh-mask">
          <span
            className="rh-word"
            style={{ transitionDelay: `${Math.min(index * 65, 320)}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </Tag>
  );
}
