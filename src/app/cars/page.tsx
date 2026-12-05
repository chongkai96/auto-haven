import type { Metadata } from "next";
import { getAllCars, getBodyTypes, getMakes } from "@/lib/cars";
import ListingsBrowser from "@/components/ListingsBrowser";

export const metadata: Metadata = {
  title: "Used Cars for Sale",
  description: "Browse AutoHaven's full range of quality pre-owned cars in Singapore.",
};

export default function CarsPage() {
  const cars = getAllCars();
  return (
    <div className="container-page pb-24 pt-12 sm:pt-16">
      <header className="mb-8 sm:mb-10">
        <p className="eyebrow">The showroom</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
          Cars for sale
        </h1>
        <p className="mt-3 max-w-lg text-muted">
          Our complete inventory, refreshed daily from our listing.
        </p>
      </header>
      <h2 className="sr-only">Search and results</h2>
      <ListingsBrowser cars={cars} makes={getMakes()} bodyTypes={getBodyTypes()} />
    </div>
  );
}
