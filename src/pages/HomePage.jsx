import { ArchivePillarsSection } from '../components/home/ArchivePillarsSection'
import { FeaturedHeroesSection } from '../components/home/FeaturedHeroesSection'
import { HeroBanner } from '../components/home/HeroBanner'
import { MissionStatementSection } from '../components/home/MissionStatementSection'

export function HomePage() {
  return (
    <>
      <HeroBanner />
      <MissionStatementSection />
      <FeaturedHeroesSection />
      <ArchivePillarsSection />
    </>
  )
}
