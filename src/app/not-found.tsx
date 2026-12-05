import type { Metadata } from "next";
import Link from "next/link";
import { getLatestCars } from "@/lib/cars";
import CarCard from "@/components/CarCard";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  const latest = getLatestCars(3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-strong">404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-muted">
          If you were looking for a particular car, it has most likely been sold. Our stock changes
          daily — have a look at what&apos;s in the showroom now.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/cars"
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-strong"
          >
            Browse the stock
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-border bg-card px-6 py-3 font-semibold text-ink hover:bg-background"
          >
            Back to home
          </Link>
        </div>
      </div>

      {latest.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">Latest arrivals</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
