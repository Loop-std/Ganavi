import { motion, useReducedMotion } from 'framer-motion'
import { brand } from '@/data/brand.ts'
import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

export function HeroSection() {
  const reduce = useReducedMotion()
  const frame = frames.hero

  return (
    <section className="bg-ivory lg:-mt-20">
      <div className="flex min-h-[calc(100svh-4.5rem)] flex-col lg:grid lg:min-h-svh lg:grid-cols-12">
        <ImageReveal className="relative min-h-[42svh] flex-1 lg:col-span-7 lg:min-h-svh">
          <img
            src={frame.src}
            alt={frame.alt}
            width={1600}
            height={2000}
            sizes="(min-width: 1024px) 58vw, 100vw"
            decoding="async"
            fetchPriority="high"
            style={{
              ['--hero-focus' as string]: frame.position,
              ['--hero-focus-lg' as string]: frame.positionLarge ?? frame.position,
            }}
            className="absolute inset-0 h-full w-full object-cover [object-position:var(--hero-focus)] lg:[object-position:var(--hero-focus-lg)]"
          />
        </ImageReveal>

        <div className="flex flex-col justify-end px-5 py-8 sm:px-8 lg:col-span-5 lg:justify-center lg:px-12 lg:py-28 xl:px-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduce ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-sans text-[0.72rem] tracking-[0.22em] text-wine">
              {brand.home.kicker}
            </p>
            <h1 className="mt-4 max-w-[12ch] font-display text-[2.7rem] leading-[0.92] font-medium tracking-[-0.02em] text-espresso sm:text-5xl lg:text-[4.25rem]">
              {brand.home.title}
            </h1>
            <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-espresso/75">
              {brand.home.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton to={paths.collections}>Explore Collections</PrimaryButton>
              <SecondaryButton to={paths.ourStory}>Discover Our Story</SecondaryButton>
            </div>
            <ScrollCue />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ScrollCue() {
  const reduce = useReducedMotion()

  return (
    <div className="mt-12 hidden items-center gap-3 lg:flex" aria-hidden="true">
      <span className="font-sans text-xs tracking-[0.22em] text-espresso/70">SCROLL</span>
      {reduce ? (
        <span className="h-px w-10 bg-espresso/40" />
      ) : (
        <motion.span
          className="h-px w-10 origin-left bg-espresso/40"
          animate={{ scaleX: [0.35, 1, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </div>
  )
}
