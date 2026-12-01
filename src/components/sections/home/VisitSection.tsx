import { paths } from '@/routes/paths.ts'
import { site, whatsappHref } from '@/data/siteConfig.ts'
import { Container } from '@/components/layout/Container.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

export function VisitSection() {
  const whatsapp = whatsappHref('Hello GANAVI, I would like to enquire about a visit to the atelier.')

  return (
    <section className="atelier-inspiration border-t border-gold/30">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="max-w-[14ch] font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl lg:text-7xl">
              Your next creation begins here.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton to={paths.contact}>Contact</PrimaryButton>
              {whatsapp ? (
                <SecondaryButton href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp enquiry
                </SecondaryButton>
              ) : null}
              <SecondaryButton to={paths.enquiry}>Prepare a design brief</SecondaryButton>
            </div>
          </div>
          <div className="border-t border-espresso/15 pt-6 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:pt-0">
            <p className="font-sans text-sm text-wine">The atelier</p>
            <p className="mt-3 font-display text-4xl leading-none text-espresso">By appointment.</p>
            <p className="mt-4 max-w-sm font-sans text-base leading-relaxed text-espresso/75">
              {site.address || 'Boutique address to be confirmed.'} {site.hours || 'Opening hours to be confirmed.'}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
