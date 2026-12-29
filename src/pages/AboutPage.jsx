import { AboutCtaSection } from '../components/about/AboutCtaSection'
import { AboutHeroSection } from '../components/about/AboutHeroSection'
import { ContributionProcessSection } from '../components/about/ContributionProcessSection'
import { CoreValuesSection } from '../components/about/CoreValuesSection'
import { EditorialStandardsSection } from '../components/about/EditorialStandardsSection'
import { MissionVisionSection } from '../components/about/MissionVisionSection'
import { PreservationSection } from '../components/about/PreservationSection'

export function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <PreservationSection />
      <ContributionProcessSection />
      <EditorialStandardsSection />
      <AboutCtaSection />
    </>
  )
}
