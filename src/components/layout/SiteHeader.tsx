import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { brandLogo } from '@/data/images.ts'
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
  const onHome = location.pathname === paths.home
  const overlay = onHome && !menu.scrolled && !open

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
        overlay ? 'border-transparent bg-ivory lg:bg-transparent' : 'border-espresso/10 bg-ivory',
      )}
    >
      <Container className="flex h-[4.5rem] items-center gap-6 lg:h-20">
        <Link
          to={paths.home}
          className="shrink-0 rounded-none"
          aria-label={`${site.name}, home`}
        >
          {brandLogo ? (
            <img src={brandLogo.src} alt={brandLogo.alt} className="h-10 w-auto" />
          ) : (
            <>
              <span className="block font-display text-[1.65rem] leading-none tracking-[0.16em] whitespace-nowrap text-espresso">
                {site.name}
              </span>
              <span className="mt-1 block font-sans text-[0.68rem] text-wine">{site.descriptor}</span>
            </>
          )}
        </Link>

        <DesktopNavigation className="hidden min-w-0 flex-1 xl:flex" />

        <div className="ml-auto flex items-center gap-3 xl:ml-0">
          <div className="hidden xl:block">
            <PrimaryButton to={paths.enquiry}>Enquire</PrimaryButton>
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
