import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

export function IntroducingSection() {
  const frame = frames.intro

  return (
    <section className="border-t border-espresso/10">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <ImageReveal>
              <EditorialImage src={frame.src} alt={frame.alt} aspect="portrait" />
            </ImageReveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pb-6">
            <h2 className="max-w-[12ch] font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl lg:text-7xl">
              The art of being individual.
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/75">
              At Ganavi, every creation begins with an idea and takes shape through thoughtful
              design, careful craftsmanship and attention to detail. We bring individuality into
              every stitch.
            </p>
            <div className="mt-8">
              <SecondaryButton to={paths.ourStory}>The Ganavi Story</SecondaryButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
