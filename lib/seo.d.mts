import type { Metadata } from "next";
export type PublicPath = "/" | "/open-recruitment" | "/diklat";
export const SITE_URL: string;
export const ORGANIZATION_ID: string;
export const pages: Readonly<Record<PublicPath, {label:string;description:string}>>;
export function pageMetadata(path: PublicPath, year: string): Metadata;
export function pageGraph(path: PublicPath, year: string): Record<string, unknown>;
export function serializeJsonLd(value: unknown): string;
