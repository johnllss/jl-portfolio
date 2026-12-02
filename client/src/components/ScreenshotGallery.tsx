import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Icon } from "./icons";
import { isPlaceholder, PhBox } from "./ui";

/** Screenshot grid. Click one to see it uncropped in a modal (native <dialog>: Esc closes, focus is trapped) */
export function ScreenshotGallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [slide, setSlide] = useState<"next" | "prev" | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const real = images.filter((i) => !isPlaceholder(i));

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) throw new Error("ScreenshotGallery: dialog missing");
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (n: 1 | -1) => {
    setSlide(n === 1 ? "next" : "prev");
    setOpen((o) => (o === null ? o : (o + n + real.length) % real.length));
  };

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  }

  let realIndex = -1;
  return (
    <>
      <div className="shot-row">
        {images.map((img) => {
          if (isPlaceholder(img)) return <PhBox key={img} label={img} className="shot" />;
          const idx = ++realIndex;
          return (
            <button
              key={img}
              type="button"
              className="shot-btn"
              onClick={() => {
                setSlide(null);
                setOpen(idx);
              }}
              aria-label={`Enlarge ${title} screenshot ${idx + 1} of ${real.length}`}
            >
              <img src={img} alt="" className="shot shot-img" loading="lazy" decoding="async" />
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`${title} screenshots`}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
      >
        {open !== null && (
          <div className="lightbox-frame">
            <img key={open} className={slide ? `slide-${slide}` : undefined} src={real[open]} alt={`${title} screenshot ${open + 1} of ${real.length}`} />
            <div className="lightbox-bar">
              {real.length > 1 && (
                <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous screenshot">
                  <Icon name="arrow-left" />
                </button>
              )}
              <span className="caption muted" aria-live="polite">{open + 1} / {real.length}</span>
              {real.length > 1 && (
                <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next screenshot">
                  <Icon name="arrow-right" />
                </button>
              )}
              <button type="button" className="icon-btn" onClick={() => setOpen(null)} aria-label="Close">
                <Icon name="close" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
