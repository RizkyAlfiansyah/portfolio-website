"use client";

import { useEffect } from "react";

/**
 * Adds Escape-key dismissal for the CSS :target private project modal (#private-project-modal).
 */
export function ModalKeyHandler() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && window.location.hash === "#private-project-modal") {
        window.location.hash = "#projects";
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
