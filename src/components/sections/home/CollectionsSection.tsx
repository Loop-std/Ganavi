import { Link } from 'react-router-dom'
import { collections } from '@/data/collections.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SectionHeading } from '@/components/sections/SectionHeading.tsx'
import { cn } from '@/utils/cn.ts'

const bySlug = Object.fromEntries(collections.map((item) => [item.slug, item]))

export function CollectionsSection() {
  return (
    <section className="border-t border-espresso/10">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal>
          <SectionHeading
            layout="split"
            title="Explore collections."
            description="Seven edits from the atelier. Each one is a way of beginning a garment, not a size waiting on a rail."
          />
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12 lg:mt-20 lg:gap-y-20">
            <Tile slug="ganavi-signature" aspect="editorial" className="md:col-span-7" large />
            <div className="grid gap-14 md:col-span-5 md:pt-16 lg:pt-24">
              <Tile slug="the-bridal-edit" aspect="editorial" />
              <Tile slug="the-pinterest-edit" aspect="landscape" />
            </div>
            <Tile slug="ganavi-express" aspect="portrait" className="md:col-span-4" />
            <Tile slug="threads-of-heritage" aspect="square" className="md:col-span-4 md:mt-12" />
            <Tile slug="ganavi-reimagined" aspect="portrait" className="md:col-span-4" />
            <Tile slug="everyday-muse" aspect="wide" className="md:col-span-8 md:col-start-3" />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function Tile({
  slug,
  aspect,
  className,
  large = false,
}: {
  slug: string
  aspect: 'cinema' | 'editorial' | 'landscape' | 'portrait' | 'square' | 'wide'
  className?: string
  large?: boolean
}) {
  const item = bySlug[slug]
  if (!item) return null

  return (
    <article className={cn('min-w-0', className)}>
      <Link
        to={paths.collection(item.slug)}
        className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-wine"
      >
        <div className="overflow-hidden">
          <div className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]">
            <EditorialImage
              src={item.image}
              alt={item.imageAlt}
              aspect={aspect}
              tone={item.tone}
              objectPosition={item.imagePosition}
            />
          </div>
        </div>
        <h3
          className={cn(
            'mt-4 font-display leading-none font-medium text-espresso transition-colors duration-300 group-hover:text-wine',
            large ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl',
          )}
        >
          {item.title}
        </h3>
        <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-espresso/70">
          {item.excerpt}
        </p>
        <span className="mt-4 inline-flex min-h-11 items-center font-sans text-sm text-espresso underline decoration-espresso/30 underline-offset-[6px] transition-colors duration-300 group-hover:text-wine group-hover:decoration-wine">
          Explore
        </span>
      </Link>
    </article>
  )
}
