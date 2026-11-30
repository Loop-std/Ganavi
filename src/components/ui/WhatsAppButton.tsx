import { Link, useLocation } from 'react-router-dom'
import { paths } from '@/routes/paths.ts'
import { whatsappHref } from '@/data/siteConfig.ts'

const classes =
  'fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 border border-wine bg-wine px-4 py-3 font-sans text-sm text-ivory transition-colors duration-300 hover:bg-wine-ink focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[3px] focus-visible:outline-wine md:right-6 md:bottom-6'

type Props = {
  message?: string
}

export function WhatsAppButton({
  message = 'Hello GANAVI, I would like to enquire about a bespoke piece.',
}: Props) {
  const location = useLocation()
  const href = whatsappHref(message)

  if (location.pathname === paths.enquiry) return null
  const content = (
    <>
      <WhatsAppMark />
      <span>WhatsApp</span>
    </>
  )

  if (!href) {
    return (
      <Link to={paths.enquiry} className={classes} aria-label="WhatsApp enquiry">
        {content}
      </Link>
    )
  }

  return (
    <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  )
}

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.41-.13-.95-.31-1.64-.61-2.88-1.25-4.76-4.16-4.9-4.35-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.28.64-.41 1.02-.41h.37c.3 0 .46.02.66.5.24.58.82 2 .89 2.15.07.14.12.32.02.51-.09.2-.14.32-.28.49-.14.17-.29.38-.42.51-.14.14-.28.29-.12.56.16.27.7 1.16 1.51 1.88 1.04.92 1.91 1.21 2.18 1.35.27.13.43.11.59-.07.16-.17.68-.79.86-1.06.18-.27.36-.23.6-.14.24.09 1.54.73 1.8.86.27.13.44.2.51.31.06.11.06.66-.18 1.34z"
      />
    </svg>
  )
}
