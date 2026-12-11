import { pageMetadata } from "@/lib/seo.mjs";
import PageIdentity from "@/components/PageIdentity";
import { getRisetContent } from "@/lib/riset-content";
import { getPublicSettings } from "@/lib/public-settings";
import HeroOprec from "@/components/open-recruitment/HeroOprec"
import AboutOprec from "@/components/open-recruitment/AboutOprec"
import WhyJoinOprec from "@/components/open-recruitment/WhyJoinOprec"
import AchievementsOprec from "@/components/open-recruitment/AchievementsOprec"
import WorksOprec from "@/components/open-recruitment/WorksOprec"
import GalleryOprec from "@/components/open-recruitment/GalleryOprec"
import TestimonialOprec from "@/components/open-recruitment/TestimonialOprec"
import TimelineOprec from "@/components/open-recruitment/TimelineOprec"
import AnnouncementOprec from "@/components/open-recruitment/AnnouncementOprec"
import RequirementsOprec from "@/components/open-recruitment/RequirementsOprec"
import CTAOprec from "@/components/open-recruitment/CTAOprec"

export async function generateMetadata() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return pageMetadata("/open-recruitment", tahunPelaksanaan);
}

export default async function OpenRecruitmentPage() {
  const [{ tahunPelaksanaan }, shared] = await Promise.all([getPublicSettings(), getRisetContent()]);
  return (
    <main className="editorial-program">
      <PageIdentity path="/open-recruitment" year={tahunPelaksanaan} />
      <HeroOprec />

      <section>
        <AboutOprec />
      </section>

      <WhyJoinOprec />

      <section id="prestasi">
        <AchievementsOprec achievements={shared?.achievements ?? null} />
      </section>

      <WorksOprec works={shared?.works ?? null} />

      <section id="testimoni">
        <TestimonialOprec />
      </section>

      <GalleryOprec />

      <section id="persyaratan">
        <RequirementsOprec />
      </section>

      <section id="timeline">
        <TimelineOprec tahunPelaksanaan={tahunPelaksanaan} />
      </section>

      <AnnouncementOprec />

      <section id="daftar">
        <CTAOprec />
      </section>
    </main>
  )
}