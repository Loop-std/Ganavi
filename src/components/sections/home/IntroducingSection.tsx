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
    <section className="atelier-intro border-t border-gold/25">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <ImageReveal className="atelier-arch-secondary">
              <EditorialImage src={frame.src} alt={frame.alt} aspect="portrait" />
            </ImageReveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pb-6">
            <p className="atelier-kicker mb-5">A HOUSE OF CRAFT / SINCE 2023</p>
            <h2 className="max-w-[12ch] font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl lg:text-7xl">
              The art of being individual.
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/75">
              Established in 2023, Ganavi brings together designer blouses, bridal garments, handwork and tailored creations. Every piece begins with the woman who will wear it.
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
