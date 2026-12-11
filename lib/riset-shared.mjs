export const RISET_URL = "https://ukmfriset.or.id";
export const RISET_API = RISET_URL + "/api/public/organization";
const text = value => typeof value === "string" ? value.trim() : "";
const kinds = new Set(["artikel", "essay", "cerpen", "puisi"]);
const hosts = { instagram: "www.instagram.com", facebook: "www.facebook.com", x: "www.x.com", tiktok: "www.tiktok.com", youtube: "www.youtube.com", linkedin: "www.linkedin.com" };
export function normalizeSharedData(value) {
  if (!value || value.version !== 1 || !Array.isArray(value.achievements) || !Array.isArray(value.works) || !value.organization) throw new Error("Invalid RISET public content");
  const achievements = value.achievements.filter(row => text(row?.title) && text(row?.name)).map(row => ({ title: text(row.title), name: text(row.name), badge: text(row.badge).replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").trim(), info: text(row.info), category: text(row.category), date: text(row.date) }));
  const works = value.works.filter(row => kinds.has(row?.kind) && text(row?.slug) && text(row?.title) && ![".", ".."].includes(text(row.slug))).map(row => ({ title: text(row.title), author: text(row.author), category: text(row.category), kind: row.kind, date: text(row.date), excerpt: text(row.excerpt), href: RISET_URL + "/karya/" + row.kind + "/" + encodeURIComponent(text(row.slug)) }));
  const org = value.organization;
  const profiles = {};
  for (const raw of Array.isArray(org.profiles) ? org.profiles : []) {
    try { const url = new URL(raw); if (url.protocol !== "https:" || url.username || url.password || url.port) continue; for (const [key, host] of Object.entries(hosts)) if (url.hostname === host || url.hostname === host.slice(4)) profiles[key] = url.href; } catch { /* Ignore invalid links. */ }
  }
  return { achievements, works, organization: { name: text(org.name), email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(org.email)) ? text(org.email) : "", whatsapp: /^62[0-9]{8,14}$/.test(text(org.whatsapp)) ? text(org.whatsapp) : "", address: text(org.address), profiles } };
}
