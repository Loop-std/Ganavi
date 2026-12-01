import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { brandEmblem } from '@/data/images.ts'
import { site } from '@/data/siteConfig.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { DesktopNavigation } from '@/components/navigation/DesktopNavigation.tsx'
import { MobileNavigation } from '@/components/navigation/MobileNavigation.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { cn } from '@/utils/cn.ts'

export function SiteHeader() {
  const location = useLocation()
  const [menu, setMenu] = useState({
    open: false,
    path: location.pathname,
    scrolled: false,
  })

  if (menu.path !== location.pathname) {
    setMenu({ open: false, path: location.pathname, scrolled: false })
  }

  const open = menu.path === location.pathname && menu.open

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 8
      setMenu((current) => (current.scrolled === next ? current : { ...current, scrolled: next }))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        menu.scrolled ? 'border-gold/40 bg-ivory shadow-sm' : 'border-gold/30 bg-ivory',
      )}
    >
      <div className="atelier-masthead">BESPOKE INDIAN FASHION <span aria-hidden="true">✧</span> EST. 2023</div>
      <Container className="flex h-[4.5rem] items-center gap-4 lg:h-20">
        <Link
          to={paths.home}
          className="flex shrink-0 items-center gap-2.5 rounded-none sm:gap-3"
          aria-label={`${site.name}, home`}
        >
          <img
            src={brandEmblem}
            alt=""
            width={440}
            height={493}
            className="h-12 w-auto shrink-0 rounded-sm border border-gold/50 object-contain lg:h-14"
          />
          <div className="atelier-wordmark">
            <span className="block font-display text-[1.65rem] leading-none tracking-[0.17em] whitespace-nowrap text-wine sm:text-[2rem]">
              {site.name}
            </span>
            <span className="mt-1 block font-sans text-[0.68rem] text-wine">{site.descriptor}</span>
          </div>
        </Link>

        <DesktopNavigation className="hidden min-w-0 flex-1 xl:flex" />

        <div className="ml-auto flex items-center gap-3 xl:ml-0">
          <div className="hidden xl:block">
            <PrimaryButton to={paths.enquiry}>Consultation</PrimaryButton>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center text-espresso xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenu((current) => ({ ...current, open: true, path: location.pathname }))
            }
          >
            <span className="sr-only">Open menu</span>
            <Menu strokeWidth={1.25} />
          </button>
        </div>
      </Container>
      <MobileNavigation
        open={open}
        onClose={() =>
          setMenu((current) => ({ ...current, open: false, path: location.pathname }))
        }
      />
    </header>
  )
}
