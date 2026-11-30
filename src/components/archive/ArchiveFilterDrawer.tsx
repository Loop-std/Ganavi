import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { ArchiveFacets } from '@/components/archive/ArchiveFacets.tsx'
import { useFocusTrap } from '@/hooks/useFocusTrap.ts'
import { useScrollLock } from '@/hooks/useScrollLock.ts'
import type { ArchiveQuery } from '@/features/archive/filterDesigns.ts'

type Props = {
  open: boolean
  count: number
  query: ArchiveQuery
  onChange: (key: keyof ArchiveQuery, value: string) => void
  onClear: () => void
  onClose: () => void
}

export function ArchiveFilterDrawer({ open, count, query, onChange, onClear, onClose }: Props) {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useScrollLock(open)
  useFocusTrap(open, panelRef)

  useEffect(() => {
    if (!open) return
    const background = [document.querySelector('header'), document.querySelector('footer')].filter(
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
          className="fixed inset-0 z-50 lg:hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
        >
          <button type="button" className="absolute inset-0 bg-espresso/40" aria-label="Dismiss filters" onClick={onClose} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Refine the archive"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-none"
            initial={reduce ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-[4.5rem] items-center justify-between border-b border-espresso/10 px-5">
              <p className="font-display text-3xl leading-none text-espresso">Refine</p>
              <button
                ref={closeRef}
                type="button"
                className="inline-flex size-11 items-center justify-center text-espresso"
                onClick={onClose}
              >
                <span className="sr-only">Close filters</span>
                <X strokeWidth={1.25} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">
              <ArchiveFacets query={query} onChange={onChange} idPrefix="drawer" />
            </div>
            <div className="flex gap-3 border-t border-espresso/10 px-5 py-4">
              <button
                type="button"
                className="min-h-12 flex-1 border border-espresso/25 font-sans text-sm text-espresso"
                onClick={onClear}
              >
                Clear all
              </button>
              <button
                type="button"
                className="min-h-12 flex-1 bg-wine font-sans text-sm text-ivory"
                onClick={onClose}
              >
                Show {count} {count === 1 ? 'study' : 'studies'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
