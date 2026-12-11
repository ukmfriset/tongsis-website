import { cache } from "react";
import { RISET_API, normalizeSharedData, type SharedData } from "./riset-shared.mjs";

// Server-only use from async layouts and pages; no write token or duplicate CMS.
export const getRisetContent = cache(async (): Promise<SharedData | null> => {
  try {
    const response = await fetch(RISET_API, { next: { revalidate: 60 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`RISET API: ${response.status}`);
    return normalizeSharedData(await response.json());
  } catch (error) {
    console.error("Konten publik RISET belum tersedia:", error);
    return null;
  }
});
