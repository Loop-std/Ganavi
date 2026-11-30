import { CollectionCard } from '@/components/cards/CollectionCard.tsx'
import { Container } from '@/components/layout/Container.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { collections } from '@/data/collections.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'
import { paths } from '@/routes/paths.ts'

const layout = [
  { slug: 'ganavi-signature', aspect: 'wide' as const, className: 'md:col-span-8' },
  { slug: 'the-bridal-edit', aspect: 'portrait' as const, className: 'md:col-span-4' },
  { slug: 'the-pinterest-edit', aspect: 'editorial' as const, className: 'md:col-span-5 md:mt-8' },
  { slug: 'threads-of-heritage', aspect: 'square' as const, className: 'md:col-span-7' },
  { slug: 'ganavi-express', aspect: 'landscape' as const, className: 'md:col-span-4' },
  { slug: 'ganavi-reimagined', aspect: 'cinema' as const, className: 'md:col-span-4 md:mt-10' },
  { slug: 'everyday-muse', aspect: 'landscape' as const, className: 'md:col-span-4' },
]

export function CollectionsPage() {
  useDocumentTitle(
    'Collections — GANAVI',
    'Seven Ganavi edits: signature blouses, bridal, reference-led design, priority stitching, handwork, reimagined cloth and everyday occasion wear.',
  )

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-28">
      <Reveal>
        <p className="font-sans text-sm tracking-[0.16em] text-wine">COLLECTIONS</p>
        <h1 className="display-title mt-4 max-w-4xl text-espresso">
          Discover the world of Ganavi.
        </h1>
        <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/75">
          Seven ways to begin. Each edit is a kind of commission, not a size held on a rail.
        </p>
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-12 lg:mt-20">
          {layout.map((slot) => {
            const collection = collections.find((item) => item.slug === slot.slug)
            if (!collection) return null
            return (
              <CollectionCard
                key={collection.slug}
                className={slot.className}
                aspect={slot.aspect}
                title={collection.title}
                description={collection.excerpt}
                href={paths.collection(collection.slug)}
                imageAlt={collection.imageAlt}
                season={collection.season}
                image={collection.image}
                objectPosition={collection.imagePosition}
                tone={collection.tone}
              />
            )
          })}
        </div>
      </Reveal>
    </Container>
  )
}
