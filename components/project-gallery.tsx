"use client";

import { LocaleContext, useMessages } from "@/components/locale";

import Image from "next/image";
import { useContext, useRef, useState } from "react";
import { ActionIcon } from "@/components/icons";
import { Tear } from "@/components/tear";
import type { ProjectDetail } from "@/lib/projects";

export function ProjectGallery({ gallery, slug }: { gallery: ProjectDetail["gallery"]; slug: string }) {
  const t = useMessages();
  const locale = useContext(LocaleContext);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : gallery[index];

  function step(delta: number) {
    setIndex((i) => i === null ? null : (i + delta + gallery.length) % gallery.length);
  }

  return (
    <section className="band-ink section-bg py-20 md:py-32" aria-labelledby="gallery-heading">
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="shell">
        <h2 className="ttl mb-10" id="gallery-heading">{t.gallery}</h2>
        <div className="card-list grid items-start gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map(({ image, viewport, caption }, i) => {
            const label = `${t.enlarge} ${i + 1}, ${caption || image.alt || t.viewport[viewport]}`;
            return (
              <figure key={i}>
                <button type="button" aria-label={label} title={label} aria-haspopup="dialog"
                  data-viewport={viewport} className="card relative block aspect-[4/3] overflow-hidden p-0"
                  data-umami-event="gallery_open" data-umami-event-slug={slug} data-umami-event-locale={locale}
                  onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true });
                    setIndex(i);
                    dialog.current?.showModal();
                  }}>
                  <Image src={image.url} alt={image.alt || caption || t.screenshot(t.viewport[viewport])} fill
                    className="object-contain" sizes="(min-width: 1024px) 375px, (min-width: 640px) 45vw, 92vw" />
                  <span className="absolute bottom-4 right-4">
                    <span className="skill-tile size-10"><ActionIcon name="zoom" /></span>
                  </span>
                </button>
                <figcaption className="mt-5">
                  <span className="folio block">{String(i + 1).padStart(2, "0")} / {t.viewport[viewport]}</span>
                  {caption && <p className="mt-1">{caption}</p>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
      <dialog ref={dialog} className="lightbox band-ink" aria-label={t.screens}
        onClose={(event) => {
          if (!event.currentTarget.open) setIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className="flex items-center gap-3">
          <button type="button" className="icon-button mr-auto" aria-label={t.closeGallery} title={t.closeGallery} onClick={() => dialog.current?.close()}>
            <ActionIcon name="close" />
          </button>
          {gallery.length > 1 && (
            <>
              <button type="button" className="icon-button" aria-label={t.previous} title={t.previous} onClick={() => step(-1)}>
                <ActionIcon name="back" />
              </button>
              <button type="button" className="icon-button" aria-label={t.nextImage} title={t.nextImage} onClick={() => step(1)}>
                <ActionIcon name="next" />
              </button>
            </>
          )}
        </div>
        {current && (
          <div className="relative">
            <Image src={current.image.url} alt={current.image.alt || current.caption || t.viewport[current.viewport]}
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
