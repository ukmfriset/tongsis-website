import JourneyHero from "@/components/JourneyHero";
import { getPublicSettings } from "@/lib/public-settings";

export default async function HeroDiklat() {
  const settings = await getPublicSettings();
  return <JourneyHero eyebrow={`Tahap 02 · TONGSIS ${settings.tahunPelaksanaan}`} title="Diklat TONGSIS" description="Sudah lolos seleksi? Siapkan dirimu untuk belajar, berkolaborasi, dan bertumbuh bersama." primary={{href:settings.linkDiklat || "#daftar-tongsis",label:settings.linkDiklat ? "Daftar sekarang" : "Informasi pendaftaran"}} secondary={{href:"#tentang",label:"Pelajari lebih lanjut"}} step="02" />;
}
