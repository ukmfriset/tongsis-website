import { pageGraph, serializeJsonLd, type PublicPath } from "@/lib/seo.mjs";
export default function PageIdentity({ path, year }: { path: PublicPath; year: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageGraph(path, year)) }} />;
}
