import type { Metadata } from "next";
import { getInventory } from "@/lib/cars";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import { mapsHref, telHref } from "@/lib/format";

export const metadata: Metadata = {
  title: "About & Contact",
  description: `About ${site.name} and ${site.servicing.name}, and how to reach us.`,
};

const textLink =
  "inline-block py-1.5 text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

export default function AboutPage() {
  const inventory = getInventory();
  const c = site.contact;
  const sc = site.servicing.contact;

  const companies = [
    {
      eyebrow: "Sales",
      eyebrowClass: "text-accent-strong",
      name: site.name,
      legalName: site.legalName,
      contact: c,
      instagram: site.socials.sales,
      facebook: site.socials.facebook.sales,
    },
    {
      eyebrow: "Servicing",
      eyebrowClass: "text-revo-strong",
      name: site.servicing.name,
      legalName: site.servicing.legalName,
      contact: sc,
      instagram: site.socials.servicing,
      facebook: site.socials.facebook.servicing,
    },
  ];

  return (
    <div className="container-page pb-24 pt-12 sm:pt-16">
      <header className="max-w-3xl">
        <p className="eyebrow">About</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
          About {site.name}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
          {site.description}
        </p>
        <p className="mt-5 leading-relaxed text-muted">
          We keep a tight, hand-picked selection of quality pre-owned cars and back every one with
          our own workshop, <span className="font-medium text-ink">{site.servicing.name}</span>, so
          the relationship doesn&apos;t end at the sale. Our inventory is updated daily —{" "}
          {inventory.count} cars are in stock right now.
        </p>
      </header>

      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        <Photo
          src="/images/showroom-1.jpg"
          alt="AutoHaven showroom"
          className="aspect-[4/3] w-full rounded-2xl"
        />
        <Photo
          src="/images/workshop-1.jpg"
          alt="Revo Haven workshop"
          className="aspect-[4/3] w-full rounded-2xl"
        />
      </div>

      {/* Two companies, two contacts */}
      <section className="mt-20" aria-labelledby="contact-heading">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading" className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Find us
        </h2>
        <div className="mt-10 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {companies.map((co) => (
            <div key={co.name} className="border-t border-ink pt-5">
              <p className={`eyebrow ${co.eyebrowClass}`}>{co.eyebrow}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{co.name}</h3>
              <p className="mt-1 text-sm text-muted">{co.legalName}</p>

              <dl className="mt-6 text-sm">
                <div className="flex gap-6 border-t border-border py-3.5">
                  <dt className="w-16 shrink-0 text-muted">Address</dt>
                  <dd className="leading-relaxed text-ink">
                    {co.contact.address}
                    <br />
                    <a
                      href={mapsHref(co.contact.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={textLink}
                    >
                      Get directions ↗
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-6 border-t border-border py-2">
                  <dt className="w-16 shrink-0 text-muted">Phone</dt>
                  <dd>
                    <a href={telHref(co.contact.phone)} className={`${textLink} tabular-nums`}>
                      {co.contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-6 border-t border-border py-2">
                  <dt className="w-16 shrink-0 text-muted">Email</dt>
                  <dd className="min-w-0">
                    <a href={`mailto:${co.contact.email}`} className={`${textLink} break-all`}>
                      {co.contact.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-6 border-y border-border py-2">
                  <dt className="w-16 shrink-0 text-muted">Social</dt>
                  <dd className="flex gap-5">
                    <a href={co.instagram} target="_blank" rel="noopener noreferrer" className={textLink}>
                      Instagram
                    </a>
                    <a href={co.facebook} target="_blank" rel="noopener noreferrer" className={textLink}>
                      Facebook
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Sales team */}
      <section className="mt-20 rounded-3xl bg-surface p-7 sm:p-10" aria-labelledby="team-heading">
        <p className="eyebrow">Sales team</p>
        <h2 id="team-heading" className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Speak to our sales team
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {c.team.map((m) => (
            <li key={m.name} className="rounded-2xl bg-white p-5">
              <p className="font-semibold tracking-tight text-ink">{m.name}</p>
              <p className="mt-0.5 text-sm tabular-nums text-muted">+65 {m.phone}</p>
              <div className="mt-4 flex gap-2">
                <a href={telHref(`+65${m.phone}`)} className="btn btn-outline h-10 flex-1 px-4">
                  Call
                </a>
                <a
                  href={`https://wa.me/${m.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark h-10 flex-1 px-4"
                >
                  WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
