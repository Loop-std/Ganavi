import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

export function HeroSection() {
  const reduce = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '-7%'])
  const frame = frames.hero

  return (
    <section ref={section} className="atelier-hero relative isolate overflow-hidden">
      <div className="atelier-hero-grid mx-auto grid max-w-[100rem] items-center gap-8 px-5 py-10 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-16 lg:py-14">
        <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.8 }} className="relative z-10 order-2 py-4 lg:order-1 lg:py-16">
          <p className="atelier-kicker">THE HOUSE OF GANAVI <span aria-hidden="true"> · </span> EST. 2023</p>
          <h1 className="atelier-hero-title mt-6 font-display font-medium text-wine">An art called <em className="block font-normal">individuality.</em></h1>
          <div className="atelier-rule my-7" aria-hidden="true"><span>✧</span></div>
          <p className="max-w-md text-base leading-relaxed text-espresso/80 md:text-lg">Designer blouses, bridal creations and thoughtful handwork. Inspired by you, shaped by skilled hands, made to be yours.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton to={paths.collections}>Discover the collections</PrimaryButton>
            <SecondaryButton to={paths.enquiry}>Begin a consultation</SecondaryButton>
          </div>
          <a href="#craft-story" className="mt-10 inline-flex min-h-11 items-center gap-3 text-xs tracking-[0.16em] text-wine uppercase"><span aria-hidden="true">↓</span> Discover the craft</a>
        </motion.div>
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : 1 }} className="order-1 min-w-0 lg:order-2">
          <div className="atelier-arch-frame">
            <div className="atelier-arch relative overflow-hidden">
              <motion.img src={frame.src} alt={frame.alt} width={1200} height={1500} fetchPriority="high" decoding="async" style={{ y: reduce ? 0 : drift, objectPosition: frame.position }} className="absolute inset-x-0 top-0 h-[110%] w-full object-cover" />
            </div>
            <span className="atelier-arch-seal" aria-hidden="true">✧</span>
          </div>
          <p className="mt-4 text-center text-xs text-espresso/70">{frame.placeholder ? 'Editorial reference image · not Ganavi work' : 'From the Ganavi atelier'}</p>
        </motion.div>
      </div>
      <div className="atelier-hero-strip"><span>DESIGNER BLOUSES</span><span aria-hidden="true">✧</span><span>BRIDAL</span><span aria-hidden="true">✧</span><span>HANDWORK & TAILORING</span></div>
    </section>
  )
}
