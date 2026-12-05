"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SWIPE_THRESHOLD = 40; // px of horizontal travel that counts as a swipe

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points={dir === "prev" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
    </svg>
  );
}

export default function Gallery({
  images,
  alt,
  sold = false,
}: {
  images: string[];
  alt: string;
  sold?: boolean;
}) {
  const list = images;
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const current = list[active] ?? list[0];
  const many = list.length > 1;

  const go = (delta: number) =>
    setActive((i) => (i + delta + list.length) % list.length);

  // Keep the active thumbnail in view inside the strip, without moving the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[active] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  // Arrows fade in on hover where a mouse exists; always shown on touch screens.
  const navBtn =
    "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition hover:bg-white " +
    "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100";

  return (
    <div>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={`Photos of ${alt}`}
        tabIndex={many ? 0 : undefined}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          }
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (!many || touchStartX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
        }}
        className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface"
      >
        {current && (
          <Image
            key={current}
            src={current}
            alt={many ? `${alt} — photo ${active + 1} of ${list.length}` : alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        )}
        {sold && (
          <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-sm font-medium text-white">
            Sold
          </span>
        )}
        {many && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className={`${navBtn} left-3`}
            >
              <Arrow dir="prev" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className={`${navBtn} right-3`}
            >
              <Arrow dir="next" />
            </button>
            <span className="absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium tabular-nums text-white backdrop-blur">
              {active + 1} / {list.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <div
          ref={stripRef}
          className="thin-scroll relative mt-3 flex gap-2 overflow-x-auto p-1 pb-2"
        >
          {list.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View photo ${i + 1}`}
              aria-current={i === active}
              className={`relative h-16 w-[5.5rem] shrink-0 overflow-hidden rounded-xl bg-surface transition ${
                i === active
                  ? "ring-2 ring-ink ring-offset-2 ring-offset-white"
                  : "opacity-55 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
