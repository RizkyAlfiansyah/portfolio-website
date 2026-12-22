"use client";

import { useMessages } from "@/components/locale";

import { useEffect, useState } from "react";
import { IconMoon, IconSun } from "@/components/icons";

export function AnimatedThemeToggle() {
  const t = useMessages();
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  function toggle() {
    const nextDark = document.documentElement.classList.toggle("dark");
    setDark(nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Storage may be disabled. The current page still changes theme.
    }
  }

  const label = dark ? t.light : t.dark;
  return (
    <button type="button" onClick={toggle} className="icon-button" aria-label={label} title={label}>
      {dark ? <IconSun /> : <IconMoon />}
    </button>
  );
}
