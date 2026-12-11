import { EditorialIntro, EditorialEnd } from "@/components/home/EditorialHome";
import HeroHome from "@/components/home/HeroHome"
import ChoiceCardsHome from "@/components/home/ChoiceCardsHome"

import { getPublicSettings } from "@/lib/public-settings";

export default async function Home() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return (
    <main className="bg-white">
      <HeroHome tahunPelaksanaan={tahunPelaksanaan} />
      <EditorialIntro />
      <section id="pilih">
        <ChoiceCardsHome tahunPelaksanaan={tahunPelaksanaan} />
      </section>
    <EditorialEnd />
    </main>
  )
}