"use client";

import { createContext, useContext } from "react";
import { TbWorld } from "react-icons/tb";
import { ui, type Locale } from "@/lib/locale";

export const LocaleContext = createContext<Locale>("en");

export function useMessages() {
  return ui[useContext(LocaleContext)];
}

export function LanguageSwitch() {
  const locale = useContext(LocaleContext);
  const target = locale === "en" ? "id" : "en";
  const label = ui[locale].language;

  function switchLanguage() {
    const url = new URL(location.href);
    const path = url.pathname.slice(ui[locale].prefix.length);
    url.pathname = ui[target].prefix + (path === "/" ? "" : path);
    location.assign(url);
  }

  return (
    <button type="button" className="icon-button" aria-label={label} title={label} onClick={switchLanguage}
      data-umami-event="language_switch" data-umami-event-to={target} data-umami-event-locale={locale}>
      <TbWorld aria-hidden className="size-6" />
    </button>
  );
}
