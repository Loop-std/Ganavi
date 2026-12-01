import { useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { PageTransition } from '@/components/layout/PageTransition.tsx'
import { SiteFooter } from '@/components/layout/SiteFooter.tsx'
import { SiteHeader } from '@/components/layout/SiteHeader.tsx'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton.tsx'

export function RootLayout() {
  const location = useLocation()
  const outlet = useOutlet()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-svh flex-col bg-ivory text-espresso">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:bg-wine focus:px-4 focus:font-sans focus:text-sm focus:text-ivory"
      >
        Skip to content
      </a>
      <SiteHeader />
      <div className="atelier-preview-note">Design preview · Reference photography · Enquiries are not sent</div>
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  )
}
