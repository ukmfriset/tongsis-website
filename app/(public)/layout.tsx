import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPublicSettings } from "@/lib/public-settings";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { tahunPelaksanaan } = await getPublicSettings();
  return {
    title: `TONGSIS ${tahunPelaksanaan} - UKM-F RISET FISIB UTM`,
    description: `Training of Good Skill of People to Imagination and Smarter ${tahunPelaksanaan} - Ruang belajar riset, berdiskusi, dan berkarya bersama UKM-F RISET FISIB UTM.`,
  };
}

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getPublicSettings();
  const families = [...new Set([settings.fontBody, settings.fontHeading])]
    .map((name) => `family=${encodeURIComponent(name)}:wght@400;500;600;700`).join("&");
  const style = {
    "--accent-from": settings.accentFrom,
    "--accent-to": settings.accentTo,
    "--public-font-body": `'${settings.fontBody}', sans-serif`,
    "--public-font-heading": `'${settings.fontHeading}', sans-serif`,
  } as CSSProperties;
  return (
    <div className="public-shell flex flex-col flex-grow" style={style}>
      <style>{`@import url("https://fonts.googleapis.com/css2?${families}&display=swap");`}</style>
      <Navbar sanityData={settings} />
      <div className="flex-grow">{children}</div>
      <Footer tahunPelaksanaan={settings.tahunPelaksanaan} />
    </div>
  );
}
