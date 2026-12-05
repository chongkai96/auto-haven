import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import { mapsHref, telHref } from "@/lib/format";

export const metadata: Metadata = {
  title: "Servicing & Maintenance",
  description: `${site.servicing.legalName} — trusted car servicing and maintenance in Singapore for every make and model.`,
};

const sv = site.servicing;
const c = sv.contact;

const packages = [
  {
    name: "Routine Servicing",
    blurb: "Keep things running smoothly between intervals.",
    items: ["Engine oil & oil filter", "Fluid top-ups", "Multi-point safety check", "Tyre & brake inspection"],
  },
  {
    name: "Preventive Maintenance",
    blurb: "Catch issues early, before they get expensive.",
    items: ["Belts, plugs & filters", "Brakes & suspension", "Battery & electrical check", "Computer diagnostics"],
  },
  {
    name: "Major Repair Works",
    blurb: "Bigger jobs handled in-house.",
    items: ["Engine & transmission", "Air-conditioning", "Electrical faults", "Overhauls & replacements"],
  },
  {
    name: "Tyres, Wheels & Alignment",
    blurb: "Grip, comfort and straight-line stability.",
    items: ["New tyres & fitting", "Wheel balancing", "Wheel alignment", "Rim repair advice"],
  },
];

const steps = [
  ["Tell us your car", "Send your car model and the issue or service you need."],
  ["Get a quote & slot", "We confirm the work, price and a workshop appointment."],
  ["Drive away serviced", "We service it properly and keep you posted throughout."],
];

export default function ServicingPage() {
  const waBook = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(
    `Hi ${sv.name}, I'd like to book a service.`,
  )}`;

  return (
    <>
      {/* Hero — #101010 matches the RevoHaven logo's own background. */}
      <section className="relative overflow-hidden bg-[#101010] text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_85%_10%,rgba(227,92,40,0.16),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <Image
              src={sv.logo}
              alt={sv.name}
              width={170}
              height={60}
              className="h-11 w-auto object-contain"
            />
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.18em] text-revo">
              {sv.legalName} · {sv.category}
            </p>
            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[3.5rem] xl:text-6xl">
              Servicing &amp; maintenance you can trust
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65 sm:text-lg">
              {sv.about} We service every make and model — not just cars bought from {site.name}.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={waBook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-revo h-12 px-7 text-[15px]"
              >
                Book a service on WhatsApp
              </a>
              <a href={telHref(c.phone)} className="btn btn-outline-light h-12 px-7 text-[15px]">
                Call {c.phone}
              </a>
            </div>
          </div>
          <Photo
            src="/images/workshop-1.jpg"
            alt="Revo Haven workshop"
            className="aspect-[4/3] w-full rounded-3xl ring-1 ring-white/10"
          />
        </div>
      </section>

      {/* What we offer */}
      <section className="container-page py-20 sm:py-24">
        <p className="eyebrow text-revo-strong">Services</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          What we offer
        </h2>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p, i) => (
            <div key={p.name} className="border-t border-ink pt-5">
              <p className="text-xs font-medium tabular-nums tracking-[0.18em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink">
                {p.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
                {p.items.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span
                      className="h-1 w-1 shrink-0 -translate-y-0.5 rounded-full bg-revo-strong"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted">
          Pricing depends on your car&apos;s make, model and condition. Message us for a quote.
        </p>
      </section>

      {/* Workshop gallery */}
      <section className="bg-surface">
        <div className="container-page py-20 sm:py-24">
          <p className="eyebrow">The workshop</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Inside our workshop
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            A fully-equipped workshop stocked with quality parts and Motul lubricants.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3">
            <Photo src="/images/workshop-2.jpg" alt="Servicing bay" className="aspect-[4/3] w-full rounded-2xl" />
            <Photo src="/images/workshop-3.jpg" alt="Car on the lift" className="aspect-[4/3] w-full rounded-2xl" />
            <Photo
              src="/images/workshop-4.jpg"
              alt="Tools & equipment"
              className="col-span-2 aspect-[16/9] w-full rounded-2xl lg:col-span-1 lg:aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-20 sm:py-24">
        <p className="eyebrow">Booking</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          How it works
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {steps.map(([title, body], i) => (
            <li key={title} className="border-t border-border pt-5">
              <p className="text-3xl font-semibold tabular-nums tracking-tight text-revo-strong">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>

        {/* Contact panel */}
        <div className="mt-16 flex flex-col gap-8 rounded-3xl bg-[#101010] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/55">Find us</p>
            <p className="mt-3 text-xl font-semibold tracking-tight">{sv.legalName}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">{c.address}</p>
            <div className="mt-2 flex flex-wrap gap-x-5 text-sm">
              <a
                href={mapsHref(c.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                Get directions ↗
              </a>
              <a href={telHref(c.phone)} className="py-1.5 text-white/80 hover:text-white">
                {c.phone}
              </a>
              <a href={`mailto:${c.email}`} className="py-1.5 text-white/80 hover:text-white">
                {c.email}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={waBook} target="_blank" rel="noopener noreferrer" className="btn btn-light h-12 px-7 text-[15px]">
              Book on WhatsApp
            </a>
            <Link href="/cars" className="btn btn-outline-light h-12 px-7 text-[15px]">
              Looking to buy instead?
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
