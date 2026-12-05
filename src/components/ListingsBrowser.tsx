"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import type { Car } from "@/lib/cars";
import CarCard from "./CarCard";

type SortKey = "price-asc" | "price-desc" | "depre-asc" | "mileage-asc" | "newest";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "newest", label: "Newest first" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "depre-asc", label: "Lowest depreciation" },
  { key: "mileage-asc", label: "Lowest mileage" },
];

type Filters = { query: string; make: string; body: string; maxPrice: string; sort: SortKey };

const DEFAULTS: Filters = { query: "", make: "", body: "", maxPrice: "", sort: "newest" };

// replaceState doesn't fire an event of its own, so announce filter changes.
const URL_EVENT = "autohaven:filters";

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_EVENT, onChange);
  };
}

const readSearch = () => window.location.search;

/** A pill-shaped native <select> with a custom chevron. */
function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field cursor-pointer appearance-none pr-10"
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}

export default function ListingsBrowser({
  cars,
  makes,
  bodyTypes,
}: {
  cars: Car[];
  makes: string[];
  bodyTypes: string[];
}) {
  // The URL query string is the single source of truth for the filters, so a
  // search can be shared and coming Back from a car page restores it. On the
  // server (and during hydration) it reads as empty, which keeps the full car
  // list in the statically generated HTML for search engines.
  const search = useSyncExternalStore(subscribeToUrl, readSearch, () => "");

  // Phones only: whether the secondary filters are expanded.
  const [panelOpen, setPanelOpen] = useState(false);

  const filters = useMemo<Filters>(() => {
    const p = new URLSearchParams(search);
    const make = p.get("make") ?? "";
    const body = p.get("body") ?? "";
    const max = p.get("max") ?? "";
    const sort = p.get("sort") as SortKey | null;
    return {
      query: p.get("q") ?? "",
      make: makes.includes(make) ? make : "",
      body: bodyTypes.includes(body) ? body : "",
      maxPrice: /^\d+$/.test(max) ? max : "",
      sort: sort && SORTS.some((s) => s.key === sort) ? sort : "newest",
    };
  }, [search, makes, bodyTypes]);

  const write = (next: Filters) => {
    const p = new URLSearchParams();
    if (next.query) p.set("q", next.query);
    if (next.make) p.set("make", next.make);
    if (next.body) p.set("body", next.body);
    if (next.maxPrice) p.set("max", next.maxPrice);
    if (next.sort !== "newest") p.set("sort", next.sort);
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
    window.dispatchEvent(new Event(URL_EVENT));
  };

  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    write({ ...filters, [key]: value });

  const { query, make, body, maxPrice, sort } = filters;
  const isFiltered = query.trim() !== "" || make !== "" || body !== "" || maxPrice !== "";
  const isDirty = isFiltered || sort !== "newest";
  // How many of the tucked-away (non-search) controls are in use.
  const panelCount = [make, body, maxPrice, sort !== "newest" ? "x" : ""].filter(Boolean).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cap = maxPrice ? Number(maxPrice) : Infinity;

    const result = cars.filter((c) => {
      if (q && !c.title.toLowerCase().includes(q)) return false;
      if (make && c.make !== make) return false;
      if (body && c.bodyType !== body) return false;
      if ((c.price ?? Infinity) > cap) return false;
      return true;
    });

    result.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return (a.price ?? Infinity) - (b.price ?? Infinity);
        case "price-desc":
          return (b.price ?? -Infinity) - (a.price ?? -Infinity);
        case "depre-asc":
          return (a.depreciation ?? Infinity) - (b.depreciation ?? Infinity);
        case "mileage-asc":
          return (a.mileage ?? Infinity) - (b.mileage ?? Infinity);
        case "newest":
        default:
          return (b.firstSeen ?? "").localeCompare(a.firstSeen ?? "") || b.id - a.id;
      }
    });
    return result;
  }, [cars, query, make, body, maxPrice, sort]);

  const reset = () => write(DEFAULTS);

  return (
    <div>
      <form role="search" aria-label="Filter cars" onSubmit={(e) => e.preventDefault()}>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.5" y2="16.5" />
            </svg>
            <input
              type="search"
              aria-label="Search make or model"
              className="field pl-11"
              placeholder="Search make or model"
              value={query}
              onChange={(e) => set("query", e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            aria-expanded={panelOpen}
            aria-controls="filter-panel"
            className={`btn px-5 lg:hidden ${panelOpen || panelCount > 0 ? "btn-dark" : "btn-outline"}`}
          >
            Filters{panelCount > 0 ? ` · ${panelCount}` : ""}
          </button>
        </div>

        <div
          id="filter-panel"
          className={`mt-2 gap-2 sm:grid-cols-2 lg:grid lg:grid-cols-4 ${panelOpen ? "grid" : "hidden"}`}
        >
          <Select label="Make" value={make} onChange={(v) => set("make", v)}>
            <option value="">All makes</option>
            {makes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Select>
          <Select label="Body type" value={body} onChange={(v) => set("body", v)}>
            <option value="">All body types</option>
            {bodyTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </Select>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            aria-label="Maximum price in dollars"
            className="field"
            placeholder="Max price ($)"
            value={maxPrice}
            onChange={(e) => set("maxPrice", e.target.value.replace(/\D/g, ""))}
          />
          <Select label="Sort by" value={sort} onChange={(v) => set("sort", v as SortKey)}>
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>
      </form>

      <div className="mt-8 flex min-h-11 items-center justify-between gap-4 border-b border-border pb-3">
        <p className="text-sm text-muted" aria-live="polite">
          <span className="font-medium tabular-nums text-ink">{filtered.length}</span>
          {filtered.length === cars.length
            ? ` ${cars.length === 1 ? "car" : "cars"} in stock`
            : ` of ${cars.length} cars`}
        </p>
        {isDirty && (
          <button
            type="button"
            onClick={reset}
            className="-mr-2 rounded-full px-3 py-2 text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            Reset
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-lg font-medium tracking-tight text-ink">No cars match your filters</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Try widening your search — or clear the filters to see everything in stock.
          </p>
          <button type="button" onClick={reset} className="btn btn-dark mt-6">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
