"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryEntry, MediaImage, MediaItem } from "@/content/project-media";

export function ProjectGallery({ base, entries }: { base: string; entries: GalleryEntry[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<MediaImage | null>(null);

  const show = (image: MediaImage) => {
    setOpen(image);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const single = entries.length === 1;

  const renderItem = (item: MediaItem, wide: boolean) => {
    const src = `${base}/${item.src}`;
    if (item.type === "video") {
      return (
        <figure className={wide ? "mx-auto w-full max-w-2xl" : ""}>
          <video
            className="h-auto w-full bg-surface"
            src={src}
            poster={`${base}/${item.poster}`}
            width={item.width}
            height={item.height}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={item.label}
          />
          <figcaption className="mt-2 font-display text-sm leading-5 text-muted">{item.caption}</figcaption>
        </figure>
      );
    }
    return (
      <figure>
        <button
          type="button"
          onClick={() => show(item)}
          className="block w-full cursor-zoom-in bg-surface outline-offset-3 ring-signal transition-shadow duration-100 hover:ring-4"
          aria-label={`Open larger image: ${item.caption}`}
        >
          <Image
            src={src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes={wide ? "(max-width: 1024px) 100vw, 1024px" : "(max-width: 640px) 100vw, 512px"}
            className="h-auto w-full"
          />
        </button>
        <figcaption className="mt-2 font-display text-sm leading-5 text-muted">{item.caption}</figcaption>
      </figure>
    );
  };

  return (
    <>
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {entries.map((entry, index) => {
          if (entry.type === "pair") {
            return (
              <div key={index} className="grid gap-6 sm:col-span-2 sm:grid-cols-2">
                {entry.items.map((item) => (
                  <div key={item.src}>{renderItem(item, false)}</div>
                ))}
              </div>
            );
          }
          const wide = single || entry.width / entry.height >= 2;
          return (
            <div key={entry.src} className={wide ? "sm:col-span-2" : ""}>
              {renderItem(entry, wide)}
            </div>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        aria-label={open ? open.caption : "Image viewer"}
        className="m-auto max-h-[94vh] w-[min(96vw,1600px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-night/95"
      >
        {open && (
          <figure>
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={close}
                autoFocus
                className="bg-signal px-3 py-1.5 font-display text-sm font-medium text-ink focus-visible:outline-signal"
              >
                Close
              </button>
            </div>
            <Image
              src={`${base}/${open.src}`}
              alt={open.alt}
              width={open.width}
              height={open.height}
              sizes="96vw"
              className="mx-auto h-auto max-h-[78vh] w-auto bg-paper object-contain"
            />
            <figcaption className="mt-3 font-display text-sm text-night-ink">{open.caption}</figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
