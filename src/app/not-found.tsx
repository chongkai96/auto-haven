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
    <div className="container-page pb-24 pt-20 sm:pt-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted">
          If you were looking for a particular car, it has most likely been sold. Our stock changes
          daily — have a look at what&apos;s in the showroom now.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/cars" className="btn btn-dark h-12 px-7 text-[15px]">
            Browse the stock
          </Link>
          <Link href="/" className="btn btn-outline h-12 px-7 text-[15px]">
            Back to home
          </Link>
        </div>
      </div>

      {latest.length > 0 && (
        <section className="mt-24 border-t border-border pt-14">
          <p className="eyebrow">New in</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Latest arrivals
          </h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
