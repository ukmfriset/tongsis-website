export interface SiteSettings {
  accentFrom: string;
  accentTo: string;
  fontHeading: string;
  fontBody: string;
  tahunPelaksanaan: string;
  linkOprec?: string;
  linkDiklat?: string;
}
export const defaults: Readonly<Omit<SiteSettings, "linkOprec" | "linkDiklat">>;
export function registrationUrl(value: unknown): string | undefined;
export function normalizeSettings(data: unknown): SiteSettings;
