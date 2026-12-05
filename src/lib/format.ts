/** Display formatters for listing data. */

export function formatPrice(value: number | null): string {
  if (value == null) return "POA";
  return "$" + value.toLocaleString("en-SG");
}

export function formatMileage(km: number | null): string {
  if (km == null) return "—";
  return km.toLocaleString("en-SG") + " km";
}

/** "+65 9657 9676" -> "tel:+6596579676" */
export function telHref(phone: string): string {
  return "tel:" + phone.replace(/[^\d+]/g, "");
}

/** Google Maps search link for a street address. */
export function mapsHref(address: string): string {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);
}

/** "09-Sep-2008" -> "2008" */
export function regYear(date: string | null): string {
  if (!date) return "—";
  const m = date.match(/(\d{4})/);
  return m ? m[1] : date;
}
