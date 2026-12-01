import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { FrameStill } from '@/components/ui/FrameStill.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

const styles = [
  {
    title: 'Traditional',
    text: 'Saree, lehenga and the bridal blouse, with borders, zardozi and the weight of ceremony kept close to the cloth.',
    frame: frames.bridalEdit,
  },
  {
    title: 'Contemporary',
    text: 'The same skills, composed with a lighter hand: a neckline, a sleeve or a drape decided for the person rather than for a template.',
    frame: frames.finished,
  },
]

const steps = [
  {
    title: 'The celebration',
    text: 'A conversation about the day, the garment and the way you want to be seen in it.',
  },
  {
    title: 'Cloth and stitch',
    text: 'Silk, border, embroidery and how much ornament the piece should carry.',
  },
  {
    title: 'Fittings',
    text: 'The garment is shaped on you as it is made. Measurements belong to that room, not to a public form.',
  },
  {
    title: 'The piece',
    text: 'Finishing, and the date, are discussed once the design is known. Nothing here is a guaranteed delivery.',
  },
]

export function BridalPage() {
  useDocumentTitle(
    'Bridal — GANAVI',
    'Bridal and wedding garments from Ganavi, shaped around one celebration. No packages, prices or delivery guarantees are listed.',
  )

  return (
    <>
      <Container as="section" className="py-12 md:py-20">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="atelier-kicker">THE BRIDAL LOUNGE</p>
            <h1 className="display-title mt-4 text-espresso">
              Made for your most meaningful moments.
            </h1>
          </div>
          <p className="max-w-sm font-sans text-base leading-relaxed text-espresso/75 lg:col-span-4 lg:col-start-9">
            Thoughtfully crafted bridal and wedding creations, shaped around your style,
            celebration and individuality.
          </p>
        </Reveal>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_1.3fr]">
          <div className="atelier-arch-secondary overflow-hidden"><ImageReveal><FrameStill frame={frames.bridalFeature} priority className="aspect-[4/5]" /></ImageReveal></div>
          <div className="border-y border-gold/40 py-10 md:px-10"><p className="atelier-kicker">A PERSONAL CONSULTATION</p><h2 className="mt-4 font-display text-4xl text-wine md:text-6xl">Your celebration. Your silhouette.</h2><p className="mt-5 text-espresso/80">Bring your wedding inspiration, fabric and preferences. Discuss each detail before the design and delivery date are agreed.</p><div className="mt-7"><PrimaryButton to={`${paths.enquiry}?garment=bridal`}>Prepare a bridal enquiry</PrimaryButton></div><p className="mt-5 text-xs text-espresso/70">Editorial reference imagery; not Ganavi commissions.</p></div>
        </div>
      </Container>

      <section className="border-t border-espresso/10">
        <Container className="py-20 md:py-28">
          <Reveal>
            <h2 className="max-w-xl font-display text-4xl leading-[0.95] font-medium text-espresso md:text-6xl">
              Inspiration, held lightly.
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-espresso/75">
              A photograph, a border, a neckline from another wedding. Bring what moved you. The
              atelier uses it as a beginning, then cuts a garment that is yours. It is not copied,
              and it is not generated.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-6">
            {styles.map((style) => (
              <article key={style.title}>
                <FrameStill frame={style.frame} className="aspect-[4/5]" />
                <h3 className="mt-4 font-display text-4xl leading-none text-espresso">{style.title}</h3>
                <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-espresso/70">
                  {style.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-espresso text-ivory">
        <Container className="grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl leading-[0.95] font-medium md:text-5xl">
              Cloth, then the stitch.
            </h2>
            <p className="mt-6 font-sans text-base leading-relaxed text-ivory/75">
              Banarasi, brocade, tissue and a hand of zardozi or a quieter thread. The embroidery
              follows the cloth. It does not cover a decision that was never made.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ivory/60">
              Prices, packages and delivery dates are not listed. They are spoken only when the
              design is known.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <FrameStill frame={frames.reference} className="aspect-[3/4]" />
            <FrameStill frame={frames.cloth} className="aspect-[3/4] sm:mt-10" />
          </div>
        </Container>
      </section>

      <Container as="section" className="py-20 md:py-28">
        <Reveal>
          <h2 className="font-display text-4xl leading-none font-medium text-espresso md:text-5xl">
            A consultation, in order.
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-espresso/15 pt-4">
                <p className="font-sans text-sm text-wine">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-display text-3xl leading-none text-espresso">{step.title}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-espresso/70">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <PrimaryButton to={`${paths.enquiry}?garment=bridal`}>Begin a bridal enquiry</PrimaryButton>
          </div>
        </Reveal>
      </Container>
    </>
  )
}
