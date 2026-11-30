import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

export function ArtisansSection() {
  const frame = frames.artisans

  return (
    <section className="border-t border-espresso/10">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ImageReveal>
              <EditorialImage
                src={frame.src}
                alt={frame.alt}
                aspect="landscape"
                objectPosition={frame.position}
              />
            </ImageReveal>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pb-4">
            <h2 className="font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl">
              Crafted by hands that understand the art.
            </h2>
            <p className="mt-6 font-sans text-base leading-relaxed text-espresso/75">
              Behind every beautiful creation is a process shaped by skill, patience and attention
              to detail.
            </p>
            <div className="mt-8">
              <SecondaryButton to={paths.artisans}>Meet Our Artisans</SecondaryButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
