declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

export function trackUmami(event: string, data: Record<string, string>) {
  try {
    window.umami?.track(event, data);
  } catch {
    // Analytics must never break the page.
  }
}

export function trackUmamiOnce(event: string, data: Record<string, string>) {
  try {
    if (sessionStorage.getItem(`umami:${event}`)) return;
    sessionStorage.setItem(`umami:${event}`, "1");
  } catch {
    // Storage blocked: fall back to once per page load.
  }
  trackUmami(event, data);
}
