export const defaults = Object.freeze({ accentFrom: "#F27405", accentTo: "#A6691F", fontHeading: "Space Grotesk", fontBody: "Inter", tahunPelaksanaan: "2026" });
const color = (value, fallback) => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
const font = (value, fallback) => typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9 -]{0,79}$/.test(value.trim()) ? value.trim() : fallback;
export function registrationUrl(value) {
  if (typeof value !== "string") return undefined;
  try {
    const url = new URL(value.trim());
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch { /* Invalid URL */ }
  return undefined;
}
export function normalizeSettings(data) {
  const theme = data?.theme;
  const settings = data?.settings;
  return {
    accentFrom: color(theme?.accentFrom, defaults.accentFrom),
    accentTo: color(theme?.accentTo, defaults.accentTo),
    fontHeading: font(theme?.fontHeading, defaults.fontHeading),
    fontBody: font(theme?.fontBody, defaults.fontBody),
    tahunPelaksanaan: typeof settings?.tahunPelaksanaan === "string" && /^\d{4}$/.test(settings.tahunPelaksanaan) ? settings.tahunPelaksanaan : defaults.tahunPelaksanaan,
    linkOprec: registrationUrl(settings?.linkOprec),
    linkDiklat: registrationUrl(settings?.linkDiklat),
  };
}
