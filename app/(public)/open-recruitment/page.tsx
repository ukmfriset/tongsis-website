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

export default async function OpenRecruitmentPage() {
  const { tahunPelaksanaan } = await getPublicSettings();
  return (
    <main className="editorial-program">
      <HeroOprec />

      <section>
        <AboutOprec />
      </section>

      <WhyJoinOprec />

      <section id="prestasi">
        <AchievementsOprec />
      </section>

      <WorksOprec />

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