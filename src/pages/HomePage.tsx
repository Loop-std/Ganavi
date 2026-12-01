import { ArchivePreviewSection } from '@/components/sections/home/ArchivePreviewSection.tsx'
import { ArtisansSection } from '@/components/sections/home/ArtisansSection.tsx'
import { BridalFeatureSection } from '@/components/sections/home/BridalFeatureSection.tsx'
import { CollectionsSection } from '@/components/sections/home/CollectionsSection.tsx'
import { ExpressFeatureSection } from '@/components/sections/home/ExpressFeatureSection.tsx'
import { HeroSection } from '@/components/sections/home/HeroSection.tsx'
import { InspirationSection } from '@/components/sections/home/InspirationSection.tsx'
import { MotionEditSection } from '@/components/sections/home/MotionEditSection.tsx'
import { IntroducingSection } from '@/components/sections/home/IntroducingSection.tsx'
import { VisitSection } from '@/components/sections/home/VisitSection.tsx'
import { brand } from '@/data/brand.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

export function HomePage() {
  useDocumentTitle(`${brand.name} — ${brand.descriptor}`, brand.description)

  return (
    <>
      <HeroSection />
      <IntroducingSection />
      <CollectionsSection />
      <ArtisansSection />
      <InspirationSection />
      <MotionEditSection />
      <BridalFeatureSection />
      <ArchivePreviewSection />
      <ExpressFeatureSection />
      <VisitSection />
    </>
  )
}
