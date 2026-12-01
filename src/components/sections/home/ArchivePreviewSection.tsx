import { Link } from 'react-router-dom'
import { designs } from '@/data/archive.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'
import { SectionHeading } from '@/components/sections/SectionHeading.tsx'
import { cn } from '@/utils/cn.ts'

const layout = [
  { id: 'gnv-001', aspect: 'portrait' as const, className: 'md:col-span-7' },
  { id: 'gnv-002', aspect: 'editorial' as const, className: 'md:col-span-5 md:mt-16' },
  { id: 'gnv-003', aspect: 'cinema' as const, className: 'md:col-span-5' },
  { id: 'gnv-004', aspect: 'wide' as const, className: 'md:col-span-7' },
]

export function ArchivePreviewSection() {
  return (
    <section className="border-t border-espresso/10">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal>
          <p className="atelier-kicker mb-5">THE DESIGN VAULT / INSPIRATION LIBRARY</p>
          <SectionHeading
            layout="split"
            title="Find the details that feel like you."
            description="Discover details, silhouettes and ideas that inspire your next bespoke creation."
          />
          <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-wine">
            GNV-001, GNV-002, GNV-003 and GNV-004 are illustrative prototype entries. They are not
            verified Ganavi garments.
          </p>
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12 lg:mt-16">
            {layout.map((slot) => {
              const design = designs.find((item) => item.id === slot.id)
              if (!design) return null
              return (
                <article key={design.id} className={cn('min-w-0', slot.className)}>
                  <Link
                    to={paths.design(design.id)}
                    className="group block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-wine"
                  >
                    <div className="overflow-hidden">
                      <div className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]">
                        <EditorialImage
                          src={design.image}
                          alt={design.imageAlt}
                          aspect={slot.aspect}
                          tone={design.tone}
                          objectPosition={design.imagePosition}
                        />
                      </div>
                    </div>
                    <p className="mt-4 font-sans text-sm text-wine">{design.code}</p>
                    <h3 className="mt-2 font-display text-3xl leading-none font-medium text-espresso transition-colors duration-300 group-hover:text-wine md:text-4xl">
                      {design.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm text-espresso/60">Illustrative study</p>
                  </Link>
                </article>
              )
            })}
          </div>
          <div className="mt-12">
            <SecondaryButton to={paths.designArchive}>Explore the Design Archive</SecondaryButton>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
