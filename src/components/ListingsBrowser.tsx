"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Car } from "@/lib/cars";
import CarCard from "./CarCard";

type SortKey = "price-asc" | "price-desc" | "depre-asc" | "mileage-asc" | "newest";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "newest", label: "Latest" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "depre-asc", label: "Lowest Depreciation" },
  { key: "mileage-asc", label: "Lowest Mileage" },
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

  const fieldClass =
    "h-10 w-full rounded-lg border border-border bg-card px-3 text-sm text-ink focus:border-accent";

  return (
    <div>
      <form
        role="search"
        aria-label="Filter cars"
        onSubmit={(e) => e.preventDefault()}
        className="rounded-xl border border-border bg-card p-4 shadow-sm"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="search"
            aria-label="Search make or model"
            className={`${fieldClass} lg:col-span-2`}
            placeholder="Search make or model…"
            value={query}
            onChange={(e) => set("query", e.target.value)}
          />
          <select
            aria-label="Make"
            className={fieldClass}
            value={make}
            onChange={(e) => set("make", e.target.value)}
          >
            <option value="">All makes</option>
            {makes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select
            aria-label="Body type"
            className={fieldClass}
            value={body}
            onChange={(e) => set("body", e.target.value)}
          >
            <option value="">All body types</option>
            {bodyTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            aria-label="Maximum price in dollars"
            className={fieldClass}
            placeholder="Max price ($)"
            value={maxPrice}
            onChange={(e) => set("maxPrice", e.target.value.replace(/\D/g, ""))}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2">
            <span className="text-sm text-muted">Sort</span>
            <select
              className={`${fieldClass} w-auto`}
              value={sort}
              onChange={(e) => set("sort", e.target.value as SortKey)}
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          {isDirty && (
            <button
              type="button"
              onClick={reset}
              className="rounded-md px-2 py-1 text-sm font-medium text-accent-strong hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </form>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing <span className="font-semibold text-ink">{filtered.length}</span> of {cars.length}{" "}
        cars
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <p className="font-semibold text-ink">No cars match your filters</p>
          <p className="mt-1 text-sm text-muted">
            Try widening your search — or clear the filters to see everything in stock.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-strong"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
