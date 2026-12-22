"use client";

import { LocaleContext, LanguageSwitch, useMessages } from "@/components/locale";

import Link from "next/link";
import { useContext, useEffect, useRef, useState } from "react";
import { ActionIcon } from "@/components/icons";

export function MobileMenu({ resumeUrl, home }: { home: string; resumeUrl: string }) {
  const t = useMessages();
  const locale = useContext(LocaleContext);
  const sections = Object.keys(t.nav) as (keyof typeof t.nav)[];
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
      const rect = document.getElementById(name)?.getBoundingClientRect();
      return rect && rect.top <= innerHeight / 3 && rect.bottom > innerHeight / 3;
    });
    setCurrent(home ? "projects" : atEnd ? "contact" : active ?? "");
    if (!panel.current) return;
    panel.current.returnValue = "";
    panel.current.showModal();
  }

  return (
    <div className="flex md:hidden">
      <button ref={trigger} type="button" className="icon-button" onClick={show}
        aria-label={t.open} title={t.open} aria-controls="mobile-menu" aria-haspopup="dialog">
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
        <div className="flex items-center gap-3">
          <h2 id="menu-title" className="folio mr-auto">{t.menu}</h2>
          <LanguageSwitch />
          <button type="button" className="icon-button" aria-label={t.close} title={t.close}
            onClick={() => panel.current?.close()}>
            <ActionIcon name="close" />
          </button>
        </div>
        <nav aria-label={t.primary} className="my-8">
          {sections.map(name => (
            <Link key={name} href={`${home}#${name}`} onClick={() => panel.current?.close(name)}
              aria-current={current === name ? "location" : undefined}
              className="flex min-h-16 items-center justify-between border-b border-[var(--soft)] font-mono text-[clamp(1.5rem,8vw,2.25rem)] hover:text-[var(--accent-text)] aria-[current=location]:text-[var(--accent-text)]">
              {t.nav[name]}
              {current === name && <ActionIcon name="next" />}
            </Link>
          ))}
        </nav>
        <a href={resumeUrl} download className="hard-btn w-full" onClick={() => panel.current?.close()}
          data-umami-event="cv_download" data-umami-event-location="mobile_menu" data-umami-event-locale={locale}>
          <ActionIcon name="download" /> {t.download}
        </a>
      </dialog>
    </div>
  );
}
