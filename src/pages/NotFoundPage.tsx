import { Container } from '@/components/layout/Container.tsx'
import { SectionHeading } from '@/components/sections/SectionHeading.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'
import { paths } from '@/routes/paths.ts'

export function NotFoundPage() {
  useDocumentTitle(
    'Page not found — GANAVI',
    'This address is not a page in the Ganavi atelier.',
  )

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-32">
      <SectionHeading
        as="h1"
        layout="split"
        title="This page is not in the atelier"
        description="The address does not match a room in the house. Return home, or write to the studio."
      />
      <div className="mt-10 flex flex-wrap gap-3">
        <PrimaryButton to={paths.home}>Return home</PrimaryButton>
        <SecondaryButton to={paths.contact}>Contact</SecondaryButton>
      </div>
    </Container>
  )
}
