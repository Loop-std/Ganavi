import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

export function BridalFeatureSection() {
  const frame = frames.bridalFeature

  return (
    <section className="border-t border-espresso/10 bg-ivory">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 lg:order-1 lg:col-span-4 lg:col-start-1">
            <p className="font-sans text-sm text-wine">The Bridal Edit</p>
            <h2 className="mt-4 max-w-[12ch] font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl">
              For the day you will always remember.
            </h2>
            <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-espresso/75">
              Thoughtfully crafted bridal and wedding creations, shaped around your style,
              celebration and individuality.
            </p>
            <div className="mt-8">
              <SecondaryButton to={paths.bridal}>Discover Bridal</SecondaryButton>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
            <ImageReveal>
              <EditorialImage
                src={frame.src}
                alt={frame.alt}
                aspect="editorial"
                objectPosition={frame.position}
              />
            </ImageReveal>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
