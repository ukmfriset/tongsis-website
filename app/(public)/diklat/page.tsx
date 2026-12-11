import { getPublicSettings } from "@/lib/public-settings";
import { pageMetadata } from "@/lib/seo.mjs";
import PageIdentity from "@/components/PageIdentity";
import HeroDiklat from "@/components/diklat/HeroDiklat"
import WhatIsDiklat from "@/components/diklat/WhatIsDiklat"
import TimelineDiklat from "@/components/diklat/TimelineDiklat"
import WhyJoinDiklat from "@/components/diklat/WhyJoinDiklat"
import BenefitDiklat from "@/components/diklat/BenefitDiklat"
import InfoDiklat from "@/components/diklat/InfoDiklat"
import DresscodeDiklat from "@/components/diklat/DresscodeDiklat"
import TestimonialDiklat from "@/components/diklat/TestimonialDiklat"
import GalleryDiklat from "@/components/diklat/GalleryDiklat"
import SponsorDiklat from "@/components/diklat/SponsorDiklat"
import CTADiklat from "@/components/diklat/CTADiklat"

export async function generateMetadata() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return pageMetadata("/diklat", tahunPelaksanaan);
}

export default async function DiklatPage() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return (
    <main className="editorial-program">
      <PageIdentity path="/diklat" year={tahunPelaksanaan} />
      <HeroDiklat />

      <section id="tentang">
        <WhatIsDiklat />
      </section>

      <section id="timeline">
        <TimelineDiklat />
      </section>

      <WhyJoinDiklat />

      <section id="benefit">
        <BenefitDiklat />
      </section>

      <section id="testimoni">
        <TestimonialDiklat />
      </section>

      <GalleryDiklat />

      <section id="info">
        <InfoDiklat />
      </section>

      <DresscodeDiklat />
      <SponsorDiklat />

      <section id="daftar-tongsis">
        <CTADiklat />
      </section>
    </main>
  )
}