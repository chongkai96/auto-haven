import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/lib/cars";
import { formatPrice, formatMileage, regYear } from "@/lib/format";
import DepreciationIcon from "./DepreciationIcon";

export default function CarCard({ car }: { car: Car }) {
  const isSold = car.status === "s";
  const label = [car.bodyType, regYear(car.registrationDate)].filter((v) => v && v !== "—");
  const details = [car.mileage != null ? formatMileage(car.mileage) : null, car.transmission].filter(
    Boolean,
  );

  return (
    <Link href={`/cars/${car.slug}`} className="group block rounded-2xl">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
        <Image
          src={car.images?.[0] ?? car.image}
          alt={car.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
        />
        {isSold && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">
            Sold
          </span>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 px-0.5">
        <div className="min-w-0">
          {label.length > 0 && (
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              {label.join(" · ")}
            </p>
          )}
          <h3 className="mt-1.5 line-clamp-2 text-[15px] font-medium leading-snug tracking-tight text-ink decoration-ink/30 underline-offset-4 group-hover:underline">
            {car.title}
          </h3>
          {details.length > 0 && <p className="mt-1 text-sm text-muted">{details.join(" · ")}</p>}
        </div>

        <div className="shrink-0 text-right">
          <p className="text-base font-semibold tabular-nums tracking-tight text-ink">
            {formatPrice(car.price)}
          </p>
          {car.depreciation != null && (
            <p
              className="mt-0.5 flex items-center justify-end gap-1 text-xs tabular-nums text-muted"
              title="Depreciation per year"
            >
              <DepreciationIcon size={13} />
              <span className="sr-only">Depreciation </span>
              {formatPrice(car.depreciation)}/yr
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
