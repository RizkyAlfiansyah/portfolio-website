"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ActionIcon } from "@/components/icons";
import { Tear } from "@/components/tear";
import type { ProjectDetail } from "@/lib/projects";

export function ProjectGallery({ gallery }: { gallery: ProjectDetail["gallery"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : gallery[index];

  function step(delta: number) {
    setIndex((i) => i === null ? null : (i + delta + gallery.length) % gallery.length);
  }

  return (
    <section className="band-ink relative py-20 md:py-32" aria-labelledby="gallery-heading">
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="shell">
        <h2 className="ttl mb-10" id="gallery-heading">Screen gallery</h2>
        <div className="grid items-start gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map(({ image, viewport, caption }, i) => {
            const label = `Enlarge screenshot ${i + 1}, ${caption || image.alt || viewport}`;
            return (
              <figure key={i}>
                <button type="button" aria-label={label} title={label} aria-haspopup="dialog"
                  className="group block w-full" onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true });
                    setIndex(i);
                    dialog.current?.showModal();
                  }}>
                  <span className="project-frame relative block aspect-[4/3] bg-[var(--band-surface)]" data-viewport={viewport}>
                    <Image src={image.url} alt={image.alt || caption || `${viewport} screenshot`} fill
                      className="object-contain" sizes="(min-width: 1024px) 375px, (min-width: 640px) 45vw, 92vw" />
                    <span className="absolute bottom-2 right-2 bg-[var(--band-bg)] p-2"><ActionIcon name="zoom" /></span>
                  </span>
                </button>
                <figcaption className="mt-5">
                  <span className="folio block">{String(i + 1).padStart(2, "0")} / {viewport}</span>
                  {caption && <p className="mt-1">{caption}</p>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
      <dialog ref={dialog} className="lightbox band-ink" role="dialog" aria-modal="true" aria-label="Project screenshots"
        onClose={(event) => {
          if (!event.currentTarget.open) setIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className="flex items-center gap-3">
          <button type="button" className="icon-button mr-auto" aria-label="Close gallery" title="Close gallery" onClick={() => dialog.current?.close()}>
            <ActionIcon name="close" />
          </button>
          {gallery.length > 1 && (
            <>
              <button type="button" className="icon-button" aria-label="Previous screenshot" title="Previous screenshot" onClick={() => step(-1)}>
                <ActionIcon name="back" />
              </button>
              <button type="button" className="icon-button" aria-label="Next screenshot" title="Next screenshot" onClick={() => step(1)}>
                <ActionIcon name="next" />
              </button>
            </>
          )}
        </div>
        {current && (
          <div className="relative">
            <Image src={current.image.url} alt={current.image.alt || current.caption || current.viewport}
              fill sizes="100vw" className="object-contain" loading="eager" />
          </div>
        )}
        <p aria-live="polite" className="max-h-[25dvh] overflow-y-auto text-center">
          {current && <><span className="folio mr-3">{(index ?? 0) + 1} / {gallery.length}</span>{current.caption || current.image.alt}</>}
        </p>
      </dialog>
    </section>
  );
}
