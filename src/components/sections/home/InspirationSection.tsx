import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'

const story = [
  { frame: frames.reference, label: 'The reference', aspect: 'portrait' as const, className: 'lg:col-span-4' },
  { frame: frames.cloth, label: 'The cloth', aspect: 'editorial' as const, className: 'lg:col-span-4 lg:mt-16' },
  { frame: frames.finished, label: 'The garment', aspect: 'portrait' as const, className: 'lg:col-span-4' },
]

export function InspirationSection() {
  return (
    <section className="atelier-inspiration border-t border-gold/25">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="max-w-[14ch] font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl lg:col-span-7 lg:text-7xl">
              From a saved idea to a signature look.
            </h2>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-md font-sans text-base leading-relaxed text-espresso/75">
                Bring a Pinterest reference, a photograph, a sketch or a detail you have already chosen. We sit with it,
                then talk through neckline, cloth, sleeve and how much of the reference should
                remain. The piece that follows is cut for you.
              </p>
              <div className="mt-8">
                <PrimaryButton to={paths.enquiry}>Start Your Custom Design</PrimaryButton>
              </div>
            </div>
          </div>
          <p className="mt-8 text-sm text-wine">Illustrative inspiration sequence — not a before-and-after Ganavi commission.</p>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-6">
            {story.map((item, index) => (
              <div key={item.label} className={item.className}>
                <EditorialImage
                  src={item.frame.src}
                  alt={item.frame.alt}
                  aspect={item.aspect}
                  objectPosition={'position' in item.frame ? item.frame.position : undefined}
                />
                <p className="mt-4 font-sans text-sm text-espresso/60">
                  <span className="atelier-kicker mr-3">0{index + 1}</span>{item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
