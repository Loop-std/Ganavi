import { useSearchParams } from 'react-router-dom'
import { garmentOptions } from '@/components/forms/enquirySchema.ts'
import { EnquiryForm } from '@/components/forms/EnquiryForm.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { getDesign } from '@/data/archive.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

export function CustomEnquiryPage() {
  const [params] = useSearchParams()
  const requested = params.get('reference') ?? ''
  const design = getDesign(requested)
  const garment = garmentOptions.find((option) => option.value === params.get('garment'))?.value ?? ''

  useDocumentTitle(
    'Custom enquiry — GANAVI',
    'Begin a Ganavi commission. The form stays in your browser and does not ask for measurements or send to a server.',
  )

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-28">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="font-sans text-sm tracking-[0.16em] text-wine">CUSTOM ENQUIRY</p>
          <h1 className="display-title mt-4 text-espresso">
            Let's create something uniquely yours.
          </h1>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/75">
            Share the garment, the occasion and the date you have in mind. The date is a preference
            for the conversation, not a confirmed completion.
          </p>
          <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-espresso/75">
            This note does not ask for measurements, and it is not sent. It remains in the browser
            until the atelier desk is connected.
          </p>
          {design ? (
            <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-espresso/75">
              This note begins with {design.code}, {design.name}.
            </p>
          ) : null}
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="atelier-filter-panel border border-gold/35 p-5 md:p-9">
            <p className="atelier-kicker mb-6">YOUR DESIGN BRIEF / PRIVATE PREVIEW</p>
            <EnquiryForm key={`${design?.code ?? 'new'}-${garment}`} reference={design?.code ?? ''} garment={garment} />
          </div>
        </div>
      </div>
    </Container>
  )
}
