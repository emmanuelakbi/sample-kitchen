// Every price in this app is a whole number of kobo. ₦2,500 is 250000.
// Keeping money as whole numbers means it always adds up exactly.

/** Shows kobo as naira, for example 250000 -> "₦2,500". Kobo are shown only when there are some. */
export function formatNaira(kobo: number): string {
  const naira = Math.floor(Math.abs(kobo) / 100).toLocaleString("en-NG");
  const rest = Math.abs(kobo) % 100;
  const sign = kobo < 0 ? "-" : "";
  return rest === 0 ? `${sign}₦${naira}` : `${sign}₦${naira}.${String(rest).padStart(2, "0")}`;
}
