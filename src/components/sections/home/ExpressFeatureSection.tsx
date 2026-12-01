import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'

export function ExpressFeatureSection() {
  const frame = frames.express

  return (
    <section className="bg-espresso text-ivory">
      <Reveal className="grid lg:grid-cols-12">
        <div className="px-5 py-20 sm:px-8 md:py-28 lg:col-span-6 lg:px-16 lg:py-32 xl:px-20">
          <p className="font-sans text-sm tracking-[0.16em] text-gold">GANAVI EXPRESS</p>
          <h2 className="mt-4 max-w-[14ch] font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-ivory md:text-6xl">
            When time matters, craftsmanship stays.
          </h2>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-ivory/75">
            Ganavi Express is a proposed priority stitching service for blouses that need to be
            made ahead of a date you already have. The order of the work changes. The standard of
            the stitch does not. Timing is discussed once the cloth and the design are known.
          </p>
          <div className="mt-8">
            <PrimaryButton to={paths.express} className="atelier-light-button">Explore Ganavi Express</PrimaryButton>
          </div>
        </div>
        <ImageReveal className="relative min-h-[28rem] lg:col-span-6 lg:min-h-full">
          <img
            src={frame.src}
            alt={frame.alt}
            width={1200}
            height={1500}
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="lazy"
            decoding="async"
            style={{ objectPosition: frame.position }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </ImageReveal>
      </Reveal>
    </section>
  )
}
