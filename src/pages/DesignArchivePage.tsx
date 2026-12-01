import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SlidersHorizontal } from 'lucide-react'
import { ArchiveFacets } from '@/components/archive/ArchiveFacets.tsx'
import { ArchiveFilterDrawer } from '@/components/archive/ArchiveFilterDrawer.tsx'
import { DesignCard } from '@/components/cards/DesignCard.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { fieldClass } from '@/components/forms/fieldStyles.ts'
import { categoryOptions } from '@/data/archiveTaxonomy.ts'
import { designs } from '@/data/archive.ts'
import { filterDesigns } from '@/features/archive/filterDesigns.ts'
import { useArchiveQuery } from '@/features/archive/useArchiveQuery.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'
import { paths } from '@/routes/paths.ts'
import { cn } from '@/utils/cn.ts'

const rhythm = [
  { span: 'lg:col-span-7', aspect: 'landscape' as const },
  { span: 'lg:col-span-5', aspect: 'portrait' as const },
  { span: 'lg:col-span-4', aspect: 'editorial' as const },
  { span: 'lg:col-span-4', aspect: 'cinema' as const },
  { span: 'lg:col-span-4', aspect: 'portrait' as const },
  { span: 'lg:col-span-5', aspect: 'editorial' as const },
  { span: 'lg:col-span-7', aspect: 'wide' as const },
]

const chips = [{ value: '', label: 'All designs' }, ...categoryOptions]

export function DesignArchivePage() {
  const reduce = useReducedMotion()
  const { query, update, clear, active } = useArchiveQuery()
  const [drawer, setDrawer] = useState(false)
  const results = filterDesigns(designs, query)
  const advancedCount = active.filter((item) => item.key !== 'q' && item.key !== 'category').length

  useDocumentTitle(
    'Design archive — GANAVI',
    'The Ganavi Design Archive is a library of illustrative blouse, neckline, sleeve, back and embroidery studies. These are prototypes, not verified garments.',
  )

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-28">
      <p className="font-sans text-sm tracking-[0.16em] text-wine">THE GANAVI DESIGN ARCHIVE</p>
      <h1 className="display-title mt-4 max-w-4xl text-espresso">
        Discover your next signature look.
      </h1>
      <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-espresso/75">
        A curated library of design details, silhouettes and inspirations to help you imagine
        something uniquely yours.
      </p>
      <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-wine">
        GNV-001 to GNV-040 are illustrative design briefs. Photos show visual inspiration, not the exact listed specifications. They are not
        verified Ganavi garments, prices or available stock.
      </p>

      <div className="atelier-filter-panel mt-10 border border-gold/35 p-5 md:p-8">
        <label htmlFor="archive-search" className="font-sans text-sm text-espresso/70">
          Search by design detail or reference
        </label>
        <input
          id="archive-search"
          type="search"
          value={query.q}
          placeholder="Neckline, stitch, colour, or GNV-014"
          className={fieldClass}
          onChange={(event) => update({ q: event.target.value })}
        />

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {chips.map((chip) => {
            const pressed = query.category === chip.value
            return (
              <button
                key={chip.label}
                type="button"
                aria-pressed={pressed}
                className={cn(
                  'min-h-11 border px-4 font-sans text-sm transition-colors duration-300',
                  pressed
                    ? 'border-wine bg-wine text-ivory'
                    : 'border-espresso/20 text-espresso hover:border-wine hover:text-wine',
                )}
                onClick={() => update({ category: chip.value })}
              >
                {chip.label}
              </button>
            )
          })}
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 border border-espresso/20 px-4 font-sans text-sm text-espresso lg:hidden"
            aria-expanded={drawer}
            onClick={() => setDrawer(true)}
          >
            <SlidersHorizontal strokeWidth={1.25} className="size-4" />
            Filters{advancedCount > 0 ? ` · ${advancedCount}` : ''}
          </button>
        </div>

        {active.length > 0 ? (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {active.map((item) => (
              <button
                key={`${item.key}-${item.value}`}
                type="button"
                className="inline-flex min-h-10 items-center gap-2 border border-gold/70 px-3 font-sans text-sm text-espresso"
                onClick={() => update({ [item.key]: '' })}
              >
                {item.label}
                <span aria-hidden="true">×</span>
                <span className="sr-only">Remove {item.label}</span>
              </button>
            ))}
            <button type="button" className="min-h-10 px-2 font-sans text-sm text-wine underline underline-offset-4" onClick={clear}>
              Clear all
            </button>
          </div>
        ) : null}

        <div className="mt-8 hidden lg:block">
          <ArchiveFacets query={query} onChange={(key, value) => update({ [key]: value })} />
        </div>
      </div>

      <p className="mt-10 border-b border-gold/30 pb-4 font-sans text-sm text-espresso/75" aria-live="polite">
        {results.length} {results.length === 1 ? 'study' : 'studies'}
      </p>

      {results.length === 0 ? (
        <div className="mt-8 max-w-lg border-t border-espresso/15 pt-8">
          <h2 className="font-display text-4xl leading-none text-espresso">Nothing matches.</h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-espresso/75">
            The archive has no study under this combination. Clear the filters, or try a neckline, a
            stitch, or a reference such as GNV-014.
          </p>
          <button type="button" className="mt-6 min-h-11 font-sans text-sm text-wine underline underline-offset-4" onClick={clear}>
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence initial={false}>
            {results.map((design, index) => {
              const slot = rhythm[index % rhythm.length]
              return (
                <motion.div
                  key={design.id}
                  className={cn('min-w-0', slot.span)}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <DesignCard
                    title={design.name}
                    href={paths.design(design.id)}
                    code={design.code}
                    category={design.category}
                    description={design.summary}
                    imageAlt={design.imageAlt}
                    image={design.image}
                    objectPosition={design.imagePosition}
                    tone={design.tone}
                    aspect={slot.aspect}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    fetchPriority={index < 2 ? 'high' : 'auto'}
                  />
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}

      <ArchiveFilterDrawer
        open={drawer}
        count={results.length}
        query={query}
        onChange={(key, value) => update({ [key]: value })}
        onClear={clear}
        onClose={() => setDrawer(false)}
      />
    </Container>
  )
}
