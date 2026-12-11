import JourneyHero from "@/components/JourneyHero";
import { getPublicSettings } from "@/lib/public-settings";

export default async function HeroOprec() {
  const settings = await getPublicSettings();
  return <JourneyHero eyebrow={`Tahap 01 · TONGSIS ${settings.tahunPelaksanaan}`} title="Open Recruitment" description="Kenali UKM-F RISET dan temukan kesempatan belajar, berkarya, serta bertumbuh bersama." primary={{href:settings.linkOprec || "#daftar",label:settings.linkOprec ? "Daftar sekarang" : "Informasi pendaftaran"}} secondary={{href:"#tentang",label:"Pelajari lebih lanjut"}} step="01" />;
}
