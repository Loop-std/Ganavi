import type { ReactNode } from 'react'
import { frames } from '@/data/images.ts'
import { site, whatsappHref } from '@/data/siteConfig.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { FrameStill } from '@/components/ui/FrameStill.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

const whatsappMessage = 'Hello GANAVI, I would like to enquire about a visit to the atelier.'

export function ContactPage() {
  const whatsapp = whatsappHref(whatsappMessage)

  useDocumentTitle(
    'Contact — GANAVI',
    'Contact Ganavi by appointment. Telephone, address, hours and Instagram are shown only when the atelier confirms them.',
  )

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-28">
      <Reveal className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-sans text-sm tracking-[0.16em] text-wine">CONTACT</p>
          <h1 className="display-title mt-4 text-espresso">
            Write to the atelier.
          </h1>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/75">
            Visits are by appointment. Telephone, address, hours and social profiles appear here
            only after they are confirmed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton to={paths.enquiry}>Appointment enquiry</PrimaryButton>
            {whatsapp ? (
              <SecondaryButton href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </SecondaryButton>
            ) : (
              <SecondaryButton to={paths.enquiry}>Prepare a design brief</SecondaryButton>
            )}
          </div>
        </div>
        <dl className="lg:col-span-5 lg:col-start-8">
          <Row label="Telephone">
            {site.telephone || 'Telephone to be confirmed.'}
          </Row>
          <Row label="WhatsApp">
            {site.whatsappNumber
              ? `+${site.whatsappNumber}`
              : 'The WhatsApp number will be added here once it is confirmed.'}
          </Row>
          <Row label="Email">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="underline decoration-espresso/30 underline-offset-4 hover:text-wine">
                {site.email}
              </a>
            ) : (
              'Email to be confirmed.'
            )}
          </Row>
          <Row label="Boutique address">{site.address || 'The boutique address will be published here.'}</Row>
          <Row label="Opening hours">
            {site.hours || 'Opening hours will be published here. Visits are by appointment.'}
          </Row>
          <Row label="Instagram">
            {site.instagram ? (
              <a
                href={site.instagram}
                className="underline decoration-espresso/30 underline-offset-4 hover:text-wine"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            ) : (
              'Profile to be connected.'
            )}
          </Row>
        </dl>
      </Reveal>
      <div className="mt-16 md:mt-24">
        <FrameStill frame={frames.cloth} className="aspect-[5/3] md:aspect-[5/2]" />
      </div>
    </Container>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-espresso/15 py-5">
      <dt className="font-sans text-sm text-wine">{label}</dt>
      <dd className="mt-2 font-sans text-base leading-relaxed text-espresso/80">{children}</dd>
    </div>
  )
}
