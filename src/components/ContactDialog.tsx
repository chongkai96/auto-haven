"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export default function ContactDialog({
  carTitle,
  price,
  compact = false,
}: {
  carTitle: string;
  price: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // While open: close on Escape, lock background scroll, and move keyboard
  // focus into the dialog — handing it back to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  const waText = encodeURIComponent(
    `Hi, I'm interested in the ${carTitle} (${price}). Is it still available?`,
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={compact ? "btn btn-dark" : "btn btn-dark h-12 w-full text-[15px]"}
      >
        Contact Us
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Contact our team"
            className="w-full max-w-sm rounded-3xl bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold tracking-tight text-ink">Contact our team</h2>
                <p className="mt-1 text-sm leading-snug text-muted">About the {carTitle}.</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="-mr-2 -mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted hover:bg-surface hover:text-ink"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <ul className="mt-5 divide-y divide-border border-t border-border">
              {site.contact.team.map((m) => (
                <li key={m.name} className="flex items-center justify-between gap-3 py-4">
                  <div>
                    <div className="font-medium tracking-tight text-ink">{m.name}</div>
                    <div className="text-sm tabular-nums text-muted">+65 {m.phone}</div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <a
                      href={`tel:+65${m.phone.replace(/\s/g, "")}`}
                      className="btn btn-outline h-10 px-4"
                    >
                      Call
                    </a>
                    {/* Dark text on WhatsApp green — white on it is unreadable (2:1). */}
                    <a
                      href={`https://wa.me/${m.whatsapp}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn h-10 bg-[#25D366] px-4 text-ink hover:bg-[#3be07a]"
                    >
                      WhatsApp
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
