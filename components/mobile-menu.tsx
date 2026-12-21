"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ActionIcon } from "@/components/icons";

export function MobileMenu({ sections, resumeUrl, home }: { home: string; sections: string[]; resumeUrl: string }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const desktop = matchMedia("(min-width: 768px)");
    const close = () => panel.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function show() {
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    const active = sections.find(name => {
      const rect = document.getElementById(name.toLowerCase())?.getBoundingClientRect();
      return rect && rect.top <= innerHeight / 3 && rect.bottom > innerHeight / 3;
    });
    setCurrent(home ? "Projects" : atEnd ? "Contact" : active ?? "");
    if (!panel.current) return;
    panel.current.returnValue = "";
    panel.current.showModal();
  }

  return (
    <div className="flex md:hidden">
      <button ref={trigger} type="button" className="icon-button" onClick={show}
        aria-label="Open menu" title="Open menu" aria-controls="mobile-menu" aria-haspopup="dialog">
        <ActionIcon name="menu" />
      </button>
      <dialog id="mobile-menu" ref={panel} className="mobile-menu card" aria-labelledby="menu-title"
        onClose={event => {
          const section = document.getElementById(event.currentTarget.returnValue);
          (section ?? trigger.current)?.focus({ preventScroll: true });
        }}
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
        }}
        onKeyDown={event => {
          if (event.key !== "Tab") return;
          const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a");
          const first = items[0], last = items[items.length - 1];
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}
      >
        <div className="flex items-center justify-between">
          <h2 id="menu-title" className="folio">Menu</h2>
          <button type="button" className="icon-button" aria-label="Close menu" title="Close menu"
            onClick={() => panel.current?.close()}>
            <ActionIcon name="close" />
          </button>
        </div>
        <nav aria-label="Primary" className="my-8">
          {sections.map(name => (
            <Link key={name} href={`${home}#${name.toLowerCase()}`} onClick={() => panel.current?.close(name.toLowerCase())}
              aria-current={current === name ? "location" : undefined}
              className="flex min-h-16 items-center justify-between border-b border-[var(--soft)] font-mono text-4xl hover:text-[var(--accent-text)] aria-[current=location]:text-[var(--accent-text)]">
              {name}
              {current === name && <ActionIcon name="next" />}
            </Link>
          ))}
        </nav>
        <a href={resumeUrl} download className="hard-btn w-full" onClick={() => panel.current?.close()}>
          <ActionIcon name="download" /> Download CV
        </a>
      </dialog>
    </div>
  );
}
