import { Link, useParams } from 'react-router-dom'
import { DesignCard } from '@/components/cards/DesignCard.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { SectionHeading } from '@/components/sections/SectionHeading.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'
import { getDesign, relatedDesigns } from '@/data/archive.ts'
import { whatsappHref } from '@/data/siteConfig.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'
import { paths } from '@/routes/paths.ts'

export function DesignDetailPage() {
  const { id } = useParams()
  const design = getDesign(id)
  const related = design ? relatedDesigns(design) : []
  const enquiry = design ? paths.enquiryFor(design.code) : paths.enquiry
  const whatsapp = design
    ? whatsappHref(`Hello GANAVI, I would like to enquire about ${design.code}, ${design.name}.`)
    : null

  useDocumentTitle(
    design ? `${design.code} — GANAVI` : 'Design archive — GANAVI',
    design
      ? `${design.code} ${design.name} is an illustrative study in the Ganavi archive, not a verified garment.`
      : 'This study is not in the Ganavi design archive.',
  )

  if (!design) {
    return (
      <Container as="section" className="py-16 md:py-24 lg:py-32">
        <SectionHeading
          as="h1"
          layout="split"
          title="This study is not in the archive"
          description="The reference you asked for has no page yet. Return to the archive and choose another."
        />
        <div className="mt-10">
          <SecondaryButton to={paths.designArchive}>Design archive</SecondaryButton>
        </div>
      </Container>
    )
  }

  const facts = [
    ['Category', design.category],
    ['Occasion', design.occasion],
    ['Garment', design.garmentType],
    ['Neckline', design.neckline],
    ['Sleeve', design.sleeveStyle],
    ['Back', design.backStyle],
    ['Embroidery', design.embroidery],
    ['Fabric', design.fabric],
    ['Colour', design.colour],
  ]

  return (
    <>
      <Container as="section" className="pt-12 pb-16 md:pt-20 md:pb-24">
        <Link
          to={paths.designArchive}
          className="font-sans text-sm text-espresso/70 underline decoration-espresso/25 underline-offset-4 hover:text-wine"
        >
          Design archive
        </Link>
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ImageReveal>
              <EditorialImage
                alt={design.imageAlt}
                src={design.image}
                tone={design.tone}
                aspect="portrait"
                objectPosition={design.imagePosition}
                loading="eager"
                fetchPriority="high"
              />
            </ImageReveal>
            <p className="mt-3 font-sans text-sm text-espresso/75">
              Reference photograph. Not a completed Ganavi garment.
            </p>
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <p className="font-sans text-sm tracking-[0.14em] text-wine">{design.code}</p>
            <h1 className="display-title mt-3 text-espresso">
              {design.name}
            </h1>
            <p className="mt-5 font-sans text-sm text-wine">Illustrative prototype. Not a verified Ganavi garment.</p>
            <p className="mt-5 font-sans text-base leading-relaxed text-espresso/75">{design.description}</p>
            <dl className="mt-8 border-t border-espresso/15">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-espresso/10 py-3">
                  <dt className="font-sans text-sm text-espresso/75">{label}</dt>
                  <dd className="font-sans text-sm text-espresso">{value}</dd>
                </div>
              ))}
              {design.indicativeBudgetLabel ? (
                <div className="border-b border-espresso/10 py-3">
                  <dt className="font-sans text-sm text-espresso/75">Indicative note</dt>
                  <dd className="mt-1 font-sans text-sm text-espresso">{design.indicativeBudgetLabel}</dd>
                  <dd className="mt-1 font-sans text-sm text-wine">Not a price, and not a statement of availability.</dd>
                </div>
              ) : null}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton to={enquiry}>Enquire About This Design</PrimaryButton>
              {whatsapp ? (
                <SecondaryButton href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </SecondaryButton>
              ) : (
                <SecondaryButton to={enquiry}>WhatsApp enquiry</SecondaryButton>
              )}
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 ? (
        <section className="border-t border-espresso/10">
          <Container className="py-16 md:py-24">
            <h2 className="font-display text-4xl leading-none font-medium text-espresso md:text-5xl">Related studies.</h2>
            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-wine">
              More illustrative references. Not verified Ganavi garments.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <DesignCard
                  key={item.id}
                  title={item.name}
                  href={paths.design(item.id)}
                  code={item.code}
                  category={item.category}
                  description={item.summary}
                  imageAlt={item.imageAlt}
                  image={item.image}
                  objectPosition={item.imagePosition}
                  tone={item.tone}
                  aspect="editorial"
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
