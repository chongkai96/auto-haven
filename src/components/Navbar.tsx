"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  // Remember which page the mobile menu was opened on, so it closes by itself
  // as soon as the route changes (including browser Back/Forward).
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt !== null && openAt === pathname;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) =>
    setOpenAt((prev) => {
      const wasOpen = prev !== null && prev === pathname;
      const value = typeof next === "function" ? next(wasOpen) : next;
      return value ? pathname : null;
    });

  const onServicing = pathname?.startsWith("/servicing");
  const logo = onServicing ? site.servicing.logo : site.logo;
  const logoAlt = onServicing ? site.servicing.name : site.name;
  const enquireWa = onServicing ? site.servicing.contact.whatsapp : site.contact.whatsapp;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/10"
      // Match the displayed logo's own background so the logo blends in seamlessly
      // (AutoHaven logo bg = #000000, RevoHaven logo bg = #101010).
      style={{ backgroundColor: onServicing ? "#101010" : "#000000" }}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Image
            src={logo}
            alt={logoAlt}
            width={150}
            height={48}
            priority
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 sm:flex" aria-label="Main">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-16 items-center text-sm tracking-tight transition-colors hover:text-white ${
                  active
                    ? "font-medium text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white"
                    : "text-white/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`https://wa.me/${enquireWa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light h-9 px-4"
          >
            Enquire
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 sm:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav className="border-t border-white/10 px-5 pb-5 sm:hidden" aria-label="Main">
          <ul className="divide-y divide-white/10">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex h-13 items-center justify-between py-3.5 text-lg tracking-tight ${
                      active ? "font-medium text-white" : "text-white/65"
                    }`}
                  >
                    {item.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={`https://wa.me/${enquireWa}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn btn-light mt-4 h-12 w-full text-base"
          >
            Enquire on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
