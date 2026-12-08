'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoSection } from './photos';

/*
 * The grid plus a full-screen viewer.
 *
 * The viewer indexes into one flat list rather than per section, so the arrow
 * keys carry straight from the last grad frame into the first lifestyle one
 * instead of dead-ending at every heading.
 */
export default function Gallery({ sections }: { sections: PhotoSection[] }) {
  const flat = sections.flatMap((s) => s.photos);
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpen((i) => (i === null ? null : (i + delta + flat.length) % flat.length)),
    [flat.length],
  );

  useEffect(() => {
    if (open === null) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    }

    /* The page behind the viewer must not scroll under it: on a phone a swipe
       on the overlay otherwise drags the gallery around beneath the photo. */
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  /* Offset of each section's first frame inside the flat list, so a click in
     the third section opens the right photo and not the third one overall. */
  let offset = 0;

  return (
    <>
      {sections.map((section) => {
        const base = offset;
        offset += section.photos.length;
        const wide = section.shape === 'landscape';

        return (
          <section key={section.id} id={section.id} className="mt-16 scroll-mt-20">
            <h2 className="section-title">{section.title}</h2>
            <p className="muted mt-2 measure">{section.blurb}</p>

            <div
              className={`mt-8 grid gap-4 sm:gap-6 ${
                wide ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {section.photos.map((photo, i) => {
                /* The first frame leads at twice the size. One deliberate step
                   in scale reads as an opening shot; varying every tile reads
                   as a moodboard, which is not what a booking page is. */
                const lead = i === 0;

                /* The frames after a landscape lead sit two to a row, so an odd
                   number of them strands the last one at half width beside a
                   gap. Run it full width instead and the section closes the
                   way it opened. */
                const stranded =
                  wide && !lead && i === section.photos.length - 1 && i % 2 === 1;

                /* A portrait lead grows into a 2x2 square of the three-up grid,
                   which keeps it 4:5. A landscape lead instead runs the full
                   width at its own 3:2, so the frame is shown uncropped rather
                   than squeezed into a shape it was never shot for. */
                const tile = wide
                  ? `aspect-[3/2] ${lead || stranded ? 'sm:col-span-2' : ''}`
                  : lead
                    ? 'col-span-2 aspect-[4/5] sm:row-span-2 sm:aspect-auto sm:h-full'
                    : 'aspect-[4/5]';

                const sizes = wide
                  ? lead || stranded
                    ? '(max-width: 640px) 100vw, 1000px'
                    : '(max-width: 640px) 100vw, 500px'
                  : lead
                    ? '(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 640px'
                    : '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px';

                return (
                  <button
                    key={photo.src}
                    onClick={() => setOpen(base + i)}
                    aria-label={`Open photo: ${photo.alt}`}
                    className={`panel relative w-full overflow-hidden group ${tile}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={sizes}
                      /* Heads sit near the top of a portrait frame, so a centred
                         crop takes the chin. Same 35% cut the Instagram crops
                         use. A landscape frame is already close to the tile's
                         shape, so it stays centred. */
                      className={`object-cover transition duration-300 group-hover:scale-[1.03] ${
                        wide ? 'object-center' : 'object-[50%_35%]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {open !== null && flat[open] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={flat[open].alt}
          onClick={close}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10"
          style={{ background: 'rgba(0, 0, 0, 0.92)' }}
        >
          <div className="relative w-full h-full" onClick={(e) => e.stopPropagation()}>
            <Image
              key={flat[open].src}
              src={flat[open].src}
              alt={flat[open].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 p-2.5 rounded-full text-white/80 hover:text-white"
            style={{ background: 'rgba(255, 255, 255, 0.12)' }}
          >
            <X className="w-5 h-5" />
          </button>

          {flat.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 p-2.5 rounded-full text-white/80 hover:text-white"
                style={{ background: 'rgba(255, 255, 255, 0.12)' }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 p-2.5 rounded-full text-white/80 hover:text-white"
                style={{ background: 'rgba(255, 255, 255, 0.12)' }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/60">
            {open + 1} / {flat.length}
          </p>
        </div>
      )}
    </>
  );
}
