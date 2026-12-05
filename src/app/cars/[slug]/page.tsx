import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllCars, getCar, getSimilarCars } from "@/lib/cars";
import Gallery from "@/components/Gallery";
import ContactDialog from "@/components/ContactDialog";
import CarCard from "@/components/CarCard";
import JsonLd from "@/components/JsonLd";
import DepreciationIcon from "@/components/DepreciationIcon";
import { formatPrice, formatMileage } from "@/lib/format";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getAllCars().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getCar(slug);
  if (!car) return { title: "Car not found" };
  const description = `${car.title} for sale at ${formatPrice(car.price)} — ${site.name}.`;
  const image = car.images?.[0] ?? car.image;
  return {
    title: car.title,
    description,
    openGraph: {
      type: "website",
      title: `${car.title} — ${formatPrice(car.price)}`,
      description,
      url: `${site.url}/cars/${car.slug}`,
      images: [image],
    },
  };
}

export default async function CarDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCar(slug);
  if (!car) notFound();

  const specs: { label: string; value: string | null }[] = [
    { label: "Registration", value: car.registrationDate },
    { label: "COE left", value: car.coeLeft },
    { label: "Mileage", value: formatMileage(car.mileage) },
    { label: "Engine", value: car.engineCapacity },
    { label: "Transmission", value: car.transmission },
    { label: "Fuel", value: car.fuelType },
    { label: "Body type", value: car.bodyType },
    { label: "Owners", value: car.owners },
    { label: "Scheme", value: car.vehicleScheme },
    { label: "Range (EV)", value: car.driveRange },
  ];

  const similar = getSimilarCars(car, 4);

  const vehicleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: car.title,
    ...(car.make ? { brand: { "@type": "Brand", name: car.make } } : {}),
    ...(car.model ? { model: car.model } : {}),
    ...(car.bodyType ? { bodyType: car.bodyType } : {}),
    ...(car.transmission ? { vehicleTransmission: car.transmission } : {}),
    ...(car.fuelType ? { fuelType: car.fuelType } : {}),
    ...(car.mileage != null
      ? { mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage, unitCode: "KMT" } }
      : {}),
    image: `${site.url}${car.images?.[0] ?? car.image}`,
    url: `${site.url}/cars/${car.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "SGD",
      ...(car.price != null ? { price: car.price } : {}),
      availability:
        car.status === "s" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      url: `${site.url}/cars/${car.slug}`,
      seller: { "@type": "AutoDealer", name: site.legalName },
    },
  };

  const visibleSpecs = specs.filter((s) => s.value && s.value !== "—");

  // Name + price. Shown above the photos on phones (so it's the first thing
  // you see) and at the top of the side panel on desktop.
  const summary = (
    <>
      {car.make && <p className="eyebrow">{car.make}</p>}
      <h1 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">
        {car.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-3xl font-semibold tabular-nums tracking-tight text-ink">
          {formatPrice(car.price)}
        </span>
        {car.depreciation != null && (
          <span className="inline-flex items-center gap-1.5 text-sm tabular-nums text-muted">
            <DepreciationIcon size={15} />
            {formatPrice(car.depreciation)}/yr depreciation
          </span>
        )}
      </div>
      {car.instalment != null && (
        <p className="mt-1 text-sm tabular-nums text-muted">
          Est. instalment {formatPrice(car.instalment)}/mo
        </p>
      )}
    </>
  );

  return (
    <div className="container-page pb-16 pt-6 sm:pt-8">
      <JsonLd data={vehicleJsonLd} />
      <Link
        href="/cars"
        className="-ml-1 inline-flex h-11 items-center gap-1.5 px-1 text-sm text-muted transition-colors hover:text-ink"
      >
        <span aria-hidden="true">←</span> All cars
      </Link>

      <div className="mt-2 md:hidden">{summary}</div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-8 md:mt-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-x-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="md:col-start-1">
          <Gallery
            images={car.images?.length ? car.images : [car.image]}
            alt={car.title}
            sold={car.status === "s"}
          />
        </div>

        {/* Specs + contact. Sits beside the photos on desktop, right under them on phones. */}
        <aside className="md:col-start-2 md:row-span-2 md:row-start-1">
          <div className="md:sticky md:top-24">
            <div className="hidden md:block">{summary}</div>

            <dl className="border-t border-border text-sm md:mt-7">
              {visibleSpecs.map((s) => (
                <div
                  key={s.label}
                  className="flex items-baseline justify-between gap-6 border-b border-border py-3"
                >
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="text-right font-medium text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <ContactDialog carTitle={car.title} price={formatPrice(car.price)} />
              {car.sourceLink && (
                <a
                  href={car.sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block py-3 text-center text-xs text-muted transition-colors hover:text-ink"
                >
                  View original listing on sgcarmart ↗
                </a>
              )}
            </div>
          </div>
        </aside>

        <div className="md:col-start-1">
          {car.description && (
            <section className="border-t border-border pt-8">
              <h2 className="eyebrow">Description</h2>
              <p className="mt-4 max-w-prose whitespace-pre-line text-[15px] leading-7 text-ink-soft">
                {car.description}
              </p>
            </section>
          )}

          <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="font-medium tracking-tight text-ink">Need it serviced?</p>
              <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">
                {`${site.servicing.name} handles servicing & maintenance for this car and any other make.`}
              </p>
            </div>
            <Link href="/servicing" className="btn btn-outline shrink-0 self-start bg-white sm:self-auto">
              Learn more
            </Link>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-20 border-t border-border pt-14">
          <p className="eyebrow">Keep looking</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Similar cars
          </h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile sticky contact bar */}
      <div
        data-sticky-bar
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white/90 px-5 py-3 backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="truncate text-xs text-muted">{car.title}</div>
            <div className="text-lg font-semibold tabular-nums tracking-tight text-ink">
              {formatPrice(car.price)}
            </div>
          </div>
          <div className="shrink-0">
            <ContactDialog carTitle={car.title} price={formatPrice(car.price)} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
