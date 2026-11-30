import { Container } from '@/components/layout/Container.tsx'
import { SectionHeading } from '@/components/sections/SectionHeading.tsx'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

type Props = {
  title: string
  description: string
  documentTitle?: string
}

export function PlaceholderPage({ title, description, documentTitle }: Props) {
  useDocumentTitle(documentTitle ?? `${title} — GANAVI`)

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-32">
      <SectionHeading as="h1" layout="split" title={title} description={description} />
    </Container>
  )
}
