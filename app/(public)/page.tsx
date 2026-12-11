import { pageMetadata } from "@/lib/seo.mjs";
import PageIdentity from "@/components/PageIdentity";
import { EditorialIntro, EditorialEnd } from "@/components/home/EditorialHome";
import HeroHome from "@/components/home/HeroHome"
import ChoiceCardsHome from "@/components/home/ChoiceCardsHome"

import { getPublicSettings } from "@/lib/public-settings";

export async function generateMetadata() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return pageMetadata("/", tahunPelaksanaan);
}

export default async function Home() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return (
    <main className="bg-white">
      <PageIdentity path="/" year={tahunPelaksanaan} />
      <HeroHome tahunPelaksanaan={tahunPelaksanaan} />
      <EditorialIntro />
      <section id="pilih">
        <ChoiceCardsHome tahunPelaksanaan={tahunPelaksanaan} />
      </section>
    <EditorialEnd />
    </main>
  )
}