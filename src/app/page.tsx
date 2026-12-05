import Image from "next/image";
import Link from "next/link";
import { getInventory, getLatestCars, getMakes } from "@/lib/cars";
import { site } from "@/lib/site";
import CarCard from "@/components/CarCard";
import Photo from "@/components/Photo";
import { formatPrice, mapsHref, telHref } from "@/lib/format";

// Consistent line icons for the value-prop cards (same order as site.highlights).
const HIGHLIGHT_ICONS = [
  // Pre-sales inspected — magnifier
  <>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </>,
  // Warranty — shield with check
  <>
    <path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </>,
  // Free servicing package — gift box
  <>
    <rect x="3" y="9" width="18" height="12" rx="1" />
    <path d="M3 13h18M12 9v12" />
    <path d="M7.5 9a2.5 2.5 0 0 1 0-5C10 4 12 9 12 9M16.5 9a2.5 2.5 0 0 0 0-5C14 4 12 9 12 9" />
  </>,
  // Lifetime free tow — truck
  <>
    <rect x="1" y="6" width="12" height="9" rx="1" />
    <path d="M13 9h4l3 3v3h-7z" />
    <circle cx="5" cy="17" r="1.6" />
    <circle cx="17" cy="17" r="1.6" />
  </>,
  // Own workshop support — wrench
  <>
    <path d="M14.7 6.3a4 4 0 0 0-5.66 5.66l-6.34 6.34a2 2 0 0 0 2.83 2.83l6.34-6.34a4 4 0 0 0 5.66-5.66l-2.83 2.83-2.83-2.83 2.83-2.83z" />
  </>,
];

// Icons for the servicing teaser cards (same order as site.servicing.services:
// routine servicing, preventive maintenance, major repair works, tyres/wheels).
const SERVICE_ICONS = [
  // Routine servicing — oil drop
  <path key="i" d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  // Preventive maintenance — gauge / diagnostics
  <>
    <path d="M4 18a8 8 0 1 1 16 0" />
    <path d="M12 14l3.5-3.5" />
    <circle cx="12" cy="14" r="1.2" />
  </>,
  // Major repair works — wrench
  <path
    key="i"
    d="M14.7 6.3a4 4 0 0 0-5.66 5.66l-6.34 6.34a2 2 0 0 0 2.83 2.83l6.34-6.34a4 4 0 0 0 5.66-5.66l-2.83 2.83-2.83-2.83 2.83-2.83z"
  />,
  // Tyres, wheels & alignment — wheel
  <>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
  </>,
];

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function Home() {
  const inventory = getInventory();
  const featured = getLatestCars(6);
  const spotlight = featured[0];
  const makeCount = getMakes().length;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-black text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_85%_10%,rgba(34,147,196,0.16),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
          <div>
            <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
              Used cars · Singapore
            </p>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">
              Quality <span className="whitespace-nowrap">pre-owned</span> cars,{" "}
              <span className="bg-gradient-to-r from-accent to-green bg-clip-text text-transparent">
                honestly priced.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65 sm:text-lg">
              {site.name} hand-picks every car in our showroom — and our own workshop,{" "}
              {site.servicing.name}, keeps it running long after you drive away.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/cars" className="btn btn-light h-12 px-7 text-[15px]">
                Browse the stock
              </Link>
              <Link href="/servicing" className="btn btn-outline-light h-12 px-7 text-[15px]">
                Book a service
              </Link>
            </div>

            <dl className="mt-12 flex gap-10 border-t border-white/10 pt-7 sm:gap-14">
              {[
                { label: "Cars in stock", value: inventory.count },
                { label: "Brands", value: makeCount },
                { label: "Inventory updates", value: "Daily" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-white/55">{s.label}</dt>
                  <dd className="text-2xl font-semibold tabular-nums tracking-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {spotlight && (
            <Link
              href={`/cars/${spotlight.slug}`}
              className="group relative block overflow-hidden rounded-3xl ring-1 ring-white/10"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={spotlight.images?.[0] ?? spotlight.image}
                  alt={spotlight.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 pt-20 sm:p-6 sm:pt-24">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
                    Just in
                  </p>
                  <p className="mt-1 truncate font-medium tracking-tight">{spotlight.title}</p>
                </div>
                <p className="shrink-0 text-lg font-semibold tabular-nums tracking-tight">
                  {formatPrice(spotlight.price)}
                </p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* What every car comes with (from the dealer's own banner) */}
      <section className="border-b border-border" aria-label="What every car comes with">
        <ul className="container-page grid grid-cols-2 gap-x-6 gap-y-5 py-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-border lg:py-9">
          {site.highlights.map((h, i) => (
            <li key={h.title} className="flex items-center gap-3 lg:justify-center lg:px-4">
              <svg {...iconProps} width="20" height="20" className="shrink-0 text-accent-strong">
                {HIGHLIGHT_ICONS[i]}
              </svg>
              <span className="text-sm font-medium leading-snug tracking-tight text-ink">
                {h.title}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Latest arrivals */}
      <section className="container-page py-20 sm:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">New in</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Latest arrivals
            </h2>
          </div>
          <Link
            href="/cars"
            className="shrink-0 py-2 text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            View all {inventory.count} →
          </Link>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* Showroom */}
      <section className="bg-surface">
        <div className="container-page grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Our showroom</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Come see them in person
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Drop by our showroom at WCEGA Plaza to view our cars up close. No pressure — just
              honest advice and a coffee.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-ink">
              {site.contact.address}
              <br />
              <a
                href={mapsHref(site.contact.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1.5 font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                Get directions ↗
              </a>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${site.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                WhatsApp us
              </a>
              <a href={telHref(site.contact.phone)} className="btn btn-outline bg-white">
                Call {site.contact.phone}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Photo
              src="/images/showroom-1.jpg"
              alt="AutoHaven showroom"
              className="col-span-2 aspect-[16/9] w-full rounded-2xl"
            />
            <Photo
              src="/images/showroom-2.jpg"
              alt="Showroom interior"
              className="aspect-[4/3] w-full rounded-2xl"
            />
            <Photo
              src="/images/showroom-3.jpg"
              alt="Cars on display"
              className="aspect-[4/3] w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Servicing teaser */}
      <section>
        <div className="container-page grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-revo-strong">{site.servicing.name}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Servicing &amp; maintenance for every make
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              From routine servicing to major repairs, our workshop keeps your car healthy — whether
              you bought it from us or not.
            </p>
            <Link href="/servicing" className="btn btn-outline mt-8">
              Explore servicing
            </Link>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {site.servicing.services.map((s, i) => (
              <li key={s} className="flex items-center gap-4 py-5">
                <svg {...iconProps} width="22" height="22" className="shrink-0 text-revo-strong">
                  {SERVICE_ICONS[i]}
                </svg>
                <span className="font-medium tracking-tight text-ink">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
