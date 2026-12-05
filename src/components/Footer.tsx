import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { mapsHref, telHref } from "@/lib/format";

const heading = "text-xs font-medium uppercase tracking-[0.18em] text-white/60";
// py-1.5 gives each link a comfortable tap height on phones.
const link = "inline-block py-1.5 text-white/70 transition-colors hover:text-white";

export default function Footer() {
  return (
    // Pure black so the logo (which has a black background) sits flush.
    <footer className="bg-black text-white">
      <div className="container-page grid gap-x-8 gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr]">
        <div>
          <Image
            src={site.logo}
            alt={site.name}
            width={170}
            height={55}
            className="h-10 w-auto object-contain"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {site.shortDescription}
          </p>
        </div>

        <div>
          <h3 className={heading}>Explore</h3>
          <ul className="mt-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>Contact</h3>
          <ul className="mt-3 text-sm">
            <li>
              <a href={telHref(site.contact.phone)} className={link}>
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className={link}>
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={mapsHref(site.contact.address)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link} leading-relaxed`}
              >
                {site.contact.address}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={heading}>Follow</h3>
          <ul className="mt-3 text-sm">
            <li>
              <a href={site.socials.sales} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram — @autohavensg
              </a>
            </li>
            <li>
              <a href={site.socials.facebook.sales} target="_blank" rel="noopener noreferrer" className={link}>
                Facebook — AutoHaven SG
              </a>
            </li>
            <li>
              <a href={site.socials.servicing} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram — @revohaven
              </a>
            </li>
            <li>
              <a href={site.socials.facebook.servicing} target="_blank" rel="noopener noreferrer" className={link}>
                Facebook — RevoHaven
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. <span className="italic">{site.tagline}</span>
          </p>
          <p>
            Inventory from our{" "}
            <a
              href={site.sourceListing}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              sgcarmart listing
            </a>
            , updated daily.
          </p>
        </div>
      </div>
    </footer>
  );
}
