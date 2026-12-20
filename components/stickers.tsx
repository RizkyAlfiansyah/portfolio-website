"use client";

import { useEffect, useRef, type ReactNode } from "react";

const ink = "var(--on-accent)";
const paper = "#fffaf0";

function Sticker({ color, face, children }: { color: string; face: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" stroke={ink} strokeWidth="3.5"
      strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={face} transform="translate(5 7)" fill={`color-mix(in srgb, var(--${color}) 72%, black)`} />
      <path d={face} fill={`var(--${color})`} />
      {children}
    </svg>
  );
}

const windowFace = "M15 13H78Q88 13 88 23V69Q88 79 78 79H15Q5 79 5 69V23Q5 13 15 13Z";
const tile = "M24 12H69Q82 12 82 25V67Q82 80 69 80H24Q11 80 11 67V25Q11 12 24 12Z";

const terminal = (
  <Sticker color="accent" face={windowFace}>
    <path d="M6 32H87" />
    <path stroke={paper} d="M36 23H78" />
    <path strokeWidth="5" d="M16 23h1m8 0h1M23 46l12 10-12 10m21-1h20" />
  </Sticker>
);

const brackets = (
  <Sticker color="orchid" face={tile}>
    <path strokeWidth="6" d="M32 33L19 46l13 13m29-26 13 13-13 13" />
    <path stroke={paper} strokeWidth="5" d="M51 28L42 64" />
  </Sticker>
);

const objects = [
  ["terminal", "Rust worker", terminal],
  ["chat", "LLM chat",
    <Sticker key="chat" color="accent-2" face="M21 12H72Q89 12 89 29V51Q89 68 72 68H42L19 84L23 68Q5 68 5 51V29Q5 12 21 12Z">
      <path stroke={paper} d="M14 30Q14 21 23 21H32" />
      <path strokeWidth="9" d="M29 42h.1M47 42h.1M65 42h.1" />
    </Sticker>],
  ["pin", "WFC Spot",
    <Sticker key="pin" color="mint" face="M47 89Q15 57 15 36A32 32 0 1 1 79 36Q79 57 47 89Z">
      <circle cx="47" cy="36" r="13" fill={paper} />
      <path stroke={paper} d="M24 33Q26 20 38 15" />
    </Sticker>],
  ["film", "DartClip",
    <Sticker key="film" color="cyan" face={windowFace}>
      <path d="M6 27H87M6 65H87" />
      <path stroke={paper} strokeWidth="5" strokeDasharray="6 10" d="M13 20H83M13 72H83" />
      <path fill={paper} d="M38 33L61 46 38 59Z" />
    </Sticker>],
  ["code", "Next.js", brackets],
] as const;

export function HeroStickers() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = layer.current?.closest<HTMLElement>(".hero");
    if (!hero || !layer.current) return;

    // Observe hover through the canvas so even a swinging card keeps its entire drag surface.
    const stickers = Array.from(layer.current.children);
    const clear = () => stickers.forEach(el => el.removeAttribute("data-hover"));
    const track = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.buttons) return;
      const hit = stickers.find(el => {
        const rect = el.getBoundingClientRect();
        return event.clientX >= rect.left && event.clientX <= rect.right &&
          event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      stickers.forEach(el => el.toggleAttribute("data-hover", el === hit));
    };
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerleave", clear);
    hero.addEventListener("pointerdown", clear);
    return () => {
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", clear);
      hero.removeEventListener("pointerdown", clear);
    };
  }, []);

  return (
    <div ref={layer} aria-hidden="true" className="floaters">
      {objects.map(([name, label, art]) => (
        <span key={name} className={`floater ${name}`} data-label={label}>{art}</span>
      ))}
    </div>
  );
}

const labels: Record<string, ReactNode> = {
  "01": (
    <Sticker color="cyan" face={tile}>
      <circle cx="46" cy="35" r="12" fill={paper} />
      <path fill={paper} d="M23 68Q26 51 46 51T69 68Z" />
    </Sticker>
  ),
  "02": (
    <Sticker color="accent-2" face="M12 25H31V15Q31 9 37 9H57Q63 9 63 15V25H81Q89 25 89 33V72Q89 80 81 80H12Q4 80 4 72V33Q4 25 12 25ZM40 25H54V18H40Z">
      <path d="M5 41Q47 65 88 41" />
      <rect x="40" y="46" width="14" height="15" rx="3" fill={paper} />
    </Sticker>
  ),
  "03": (
    <Sticker color="mint" face="M5 16Q29 9 47 21Q65 9 89 16V76Q66 69 47 81Q28 69 5 76Z">
      <path d="M47 21V81" />
      <path stroke={paper} strokeWidth="5" d="M16 31l19 3M16 46l19 3M59 34l19-3M59 49l13-2" />
    </Sticker>
  ),
  "04": (
    <Sticker color="orchid" face="M8 85L15 57L65 7Q70 2 75 7L87 19Q92 24 87 29L37 79Z">
      <path fill={paper} d="M15 57L37 79 8 85Z" />
      <path d="M54 18L76 40M21 64L61 24" />
      <path fill={ink} d="M8 85L11 74 19 82Z" />
    </Sticker>
  ),
  "05": (
    <Sticker color="cyan" face="M3 33L46 12 90 33 74 41V65Q46 87 18 65V41Z">
      <path d="M18 41L46 55 74 41M84 38V70" />
      <path stroke={paper} strokeWidth="5" d="M29 31L46 23" />
    </Sticker>
  ),
  "06": (
    <Sticker color="mint" face="M4 30L46 9 89 30 77 36 89 45 77 51 89 60 46 82 4 60 16 51 4 45 16 36Z">
      <path d="M16 36L46 51 77 36M16 51L46 66 77 51" />
      <path stroke={paper} strokeWidth="5" d="M29 29L46 21" />
    </Sticker>
  ),
  "07": (
    <Sticker color="orchid" face="M6 25Q6 15 16 15H37L48 26H79Q89 26 89 36V71Q89 80 79 80H16Q6 80 6 71Z">
      <path d="M7 40H88" />
      <path stroke={paper} strokeWidth="6" d="M19 54H40" />
    </Sticker>
  ),
  "08": brackets,
  "09": (
    <Sticker color="accent-2" face={windowFace}>
      <path d="M8 75L38 45M85 75L55 45" />
      <path fill={paper} d="M7 20L39 48Q47 55 55 48L86 20" />
    </Sticker>
  ),
};

export function LabelSticker({ number }: { number: string }) {
  return <span aria-hidden="true" className="label-sticker">{labels[number]}</span>;
}
