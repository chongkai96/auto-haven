"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const SWIPE_THRESHOLD = 40; // px of horizontal travel that counts as a swipe

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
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
  const current = list[active] ?? list[0];
  const many = list.length > 1;

  const go = (delta: number) =>
    setActive((i) => (i + delta + list.length) % list.length);

  const navBtn =
    "absolute top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-white backdrop-blur transition hover:bg-ink/85";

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
        className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card"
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
          <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-sm font-semibold text-white">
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
            <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-medium text-white">
              {active + 1} / {list.length}
            </span>
          </>
        )}
      </div>

      {many && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {list.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View photo ${i + 1}`}
              aria-current={i === active}
              className={`relative aspect-square overflow-hidden rounded-lg border transition ${
                i === active
                  ? "border-accent ring-2 ring-accent"
                  : "border-border opacity-80 hover:border-accent/60 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
