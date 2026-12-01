import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { brandEmblem } from '@/data/images.ts'
import { primaryNav } from '@/data/navigation.ts'
import { paths } from '@/routes/paths.ts'
import { useFocusTrap } from '@/hooks/useFocusTrap.ts'
import { useScrollLock } from '@/hooks/useScrollLock.ts'
import { cn } from '@/utils/cn.ts'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'

type Props = {
  open: boolean
  onClose: () => void
}

export function MobileNavigation({ open, onClose }: Props) {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useScrollLock(open)
  useFocusTrap(open, panelRef)

  useEffect(() => {
    if (!open) return
    const background = [document.getElementById('content'), document.querySelector('footer')].filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    )
    background.forEach((node) => node.setAttribute('inert', ''))

    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      background.forEach((node) => node.removeAttribute('inert'))
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-ivory xl:hidden"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-[4.5rem] items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <img
                src={brandEmblem}
                alt=""
                width={440}
                height={493}
                className="h-12 w-auto rounded-sm border border-gold/50 object-contain"
              />
              <p className="font-display text-[1.65rem] leading-none tracking-[0.16em] text-espresso">
                GANAVI
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex size-11 items-center justify-center text-espresso"
              onClick={onClose}
            >
              <span className="sr-only">Close menu</span>
              <X strokeWidth={1.25} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-12 sm:px-8">
            <ul className="grid gap-4">
              {primaryNav.map((item, index) => (
                <motion.li
                  key={item.to}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.35,
                    delay: reduce ? 0 : index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'block min-h-12 py-1 font-display text-[2.15rem] leading-none text-espresso sm:text-5xl',
                        isActive && 'text-wine',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10">
              <PrimaryButton to={paths.enquiry} onClick={onClose}>
                Enquire
              </PrimaryButton>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
