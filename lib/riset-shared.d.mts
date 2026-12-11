export interface SharedAchievement { title: string; name: string; badge: string; info: string; category: string; date: string }
export interface SharedWork { title: string; author: string; category: string; kind: string; date: string; excerpt: string; href: string }
export interface SharedOrganization { name: string; email: string; whatsapp: string; address: string; profiles: Partial<Record<"instagram" | "facebook" | "x" | "tiktok" | "youtube" | "linkedin", string>> }
export interface SharedData { achievements: SharedAchievement[]; works: SharedWork[]; organization: SharedOrganization }
export const RISET_URL: string;
export const RISET_API: string;
export function normalizeSharedData(value: unknown): SharedData;
