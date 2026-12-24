// Formats "2023-07-14 12:00:00" into "14 JULY 2023" (matches the design).
export function formatPublishedDate(raw: string): string {
  // Treat the API timestamp as a plain date; avoid timezone shifting.
  const datePart = raw.split(" ")[0];
  const [year, month, day] = datePart.split("-").map(Number);
  if (!year || !month || !day) return raw;

  const date = new Date(Date.UTC(year, month - 1, day));
  const formatted = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

  return formatted.toUpperCase();
}
