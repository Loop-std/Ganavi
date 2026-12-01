import { Link } from 'react-router-dom'
import { collections } from '@/data/collections.ts'
import creditsUrl from '@/assets/images/editorial/credits.json?url'
import { brandLogo, photoCredit } from '@/data/images.ts'
import { primaryNav } from '@/data/navigation.ts'
import { site, whatsappHref } from '@/data/siteConfig.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'

const year = new Date().getFullYear()

const linkClass =
  'inline-flex min-h-11 min-w-11 items-center font-sans text-sm text-espresso/80 underline decoration-espresso/20 underline-offset-4 transition-colors duration-300 hover:text-wine hover:decoration-wine'

export function SiteFooter() {
  const whatsapp = whatsappHref('Hello GANAVI, I would like to enquire about a bespoke piece.')

  return (
    <footer className="atelier-footer border-t border-gold/40">
      <Container className="pt-16 pb-28 md:pt-24 md:pb-20">
        <p className="atelier-kicker atelier-kicker-light mb-8">THE HOUSE OF GANAVI / EST. 2023</p>
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to={paths.home} className="inline-block rounded-sm" aria-label={`${site.name}, home`}>
              <img
                src={brandLogo.src}
                alt={brandLogo.alt}
                width={1122}
                height={1402}
                loading="lazy"
                decoding="async"
                className="h-auto w-40 max-w-full rounded-sm border border-gold/60 sm:w-48"
              />
            </Link>
            <p className="mt-4 font-sans text-sm text-wine">{site.descriptor}</p>
            <p className="mt-6 max-w-xs font-sans text-base leading-relaxed text-espresso/75">
              {site.philosophy}
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-sans text-sm text-wine">Atelier</p>
            <ul className="mt-4 grid gap-2">
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Collections" className="md:col-span-3">
            <p className="font-sans text-sm text-wine">Collections</p>
            <ul className="mt-4 grid gap-2">
              {collections.map((item) => (
                <li key={item.slug}>
                  <Link to={paths.collection(item.slug)} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="font-sans text-sm text-wine">Visit</p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-espresso/80">
              {site.address || 'Address to be confirmed.'} {site.hours || 'Hours to be confirmed.'}
            </p>
            <ul className="mt-4 grid gap-2">
              <li>
                <Link to={paths.contact} className={linkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <Link to={paths.enquiry} className={linkClass}>
                  Appointment enquiry
                </Link>
              </li>
              <li>
                {whatsapp ? (
                  <a href={whatsapp} className={linkClass} target="_blank" rel="noopener noreferrer">
                    WhatsApp enquiry
                  </a>
                ) : (
                  <Link to={paths.enquiry} className={linkClass}>
                    Consultation preview
                  </Link>
                )}
              </li>
              <li>
                {site.instagram ? (
                  <a
                    href={site.instagram}
                    className={linkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                ) : (
                  <span className="font-sans text-sm text-espresso/75">Instagram · to be connected</span>
                )}
              </li>
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-espresso/10 pt-6 sm:pr-36">
          <div className="flex flex-col gap-3 font-sans text-sm text-espresso/75 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} {site.name}</p>
            <p>{site.descriptor}</p>
          </div>
          <p className="mt-4 max-w-3xl font-sans text-xs leading-relaxed text-espresso/65">
            Photographs:{' '}
            <a
              href="https://www.pexels.com/license/"
              className="underline decoration-espresso/20 underline-offset-4 hover:text-wine"
            >
              Pexels license (stock reference only)
            </a>
            {'. '}
            {photoCredit}{' '}
            <a href={creditsUrl} className="underline underline-offset-4">Image sources and rights status</a>.
          </p>
        </div>
      </Container>
    </footer>
  )
}
