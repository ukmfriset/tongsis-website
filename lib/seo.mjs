export const SITE_URL = "https://tongsis.ukmfriset.or.id";
export const ORGANIZATION_ID = "https://ukmfriset.or.id/#organization";
export const pages = Object.freeze({
  "/": { label: "TONGSIS", description: "Kenali TONGSIS, Open Recruitment dan pendidikan serta pelatihan anggota baru UKM-F RISET FISIB Universitas Trunojoyo Madura." },
  "/open-recruitment": { label: "Open Recruitment", description: "Informasi penerimaan anggota baru UKM-F RISET FISIB UTM, persyaratan, tahapan pendaftaran, prestasi dan karya anggota." },
  "/diklat": { label: "Diklat TONGSIS", description: "Informasi pendidikan dan pelatihan anggota baru UKM-F RISET FISIB UTM, kegiatan, manfaat, jadwal dan persiapan Diklat." },
});
export function pageMetadata(path, year) {
  const page = pages[path];
  const title = `${page.label} ${year} | UKM-F RISET FISIB UTM`;
  const url = SITE_URL + path;
  return { title, description: page.description, alternates: { canonical: url }, openGraph: { type: "website", locale: "id_ID", siteName: "TONGSIS UKM-F RISET", title, description: page.description, url }, twitter: { card: "summary", title, description: page.description } };
}
export function pageGraph(path, year) {
  const page = pages[path];
  const url = SITE_URL + path;
  const website = SITE_URL + "/#website";
  const graph = [
    { "@type": "Organization", "@id": ORGANIZATION_ID, name: "UKM-F RISET FISIB UTM", url: "https://ukmfriset.or.id/" },
    { "@type": "WebSite", "@id": website, url: SITE_URL + "/", name: "TONGSIS UKM-F RISET", inLanguage: "id", publisher: { "@id": ORGANIZATION_ID } },
    { "@type": "WebPage", "@id": url + "#webpage", url, name: `${page.label} ${year}`, description: page.description, inLanguage: "id", isPartOf: { "@id": website }, about: { "@id": ORGANIZATION_ID }, ...(path === "/" ? {} : { breadcrumb: { "@id": url + "#breadcrumb" } }) },
  ];
  if (path !== "/") graph.push({ "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [{ "@type": "ListItem", position: 1, name: "TONGSIS", item: SITE_URL + "/" }, { "@type": "ListItem", position: 2, name: page.label, item: url }] });
  return { "@context": "https://schema.org", "@graph": graph };
}
export function serializeJsonLd(value) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
