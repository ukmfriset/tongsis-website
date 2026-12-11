import { cache } from "react";
import { client } from "@/src/sanity/client";
import { normalizeSettings } from "./site-settings.mjs";

export const getPublicSettings = cache(async () => {
  try {
    const data = await client.fetch(`{
      "theme": *[_type == "themeSettings"] | order(_updatedAt desc)[0]{accentFrom, accentTo, fontHeading, fontBody},
      "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{tahunPelaksanaan, linkOprec, linkDiklat}
    }`, {}, { next: { revalidate: 60 } });
    return normalizeSettings(data);
  } catch (error) {
    console.error("Gagal memuat pengaturan publik TONGSIS:", error);
    return normalizeSettings(null);
  }
});
