import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { FrameStill } from '@/components/ui/FrameStill.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

const steps = [
  {
    title: 'Write',
    text: 'Prepare an enquiry with the blouse, the occasion and the date you have in mind. The current prototype keeps it on your device.',
  },
  {
    title: 'Show the idea',
    text: 'Add a photograph, a sketch, a design reference such as GNV-001, or a plain description.',
  },
  {
    title: 'The atelier reads it',
    text: 'Cloth, embroidery and the existing order of work are considered together.',
  },
  {
    title: 'A reply, not a promise',
    text: 'You hear whether the piece can move forward in that order. No number of hours or days is guaranteed.',
  },
]

const needed = [
  'The garment, usually a blouse.',
  'The occasion, and a preferred date. The date is a preference.',
  'A reference, a photograph, or a description of neck, sleeve and back.',
  'Fabric or embroidery, if you already know it.',
  'How you would like to be reached. Fittings are discussed once an address is confirmed.',
]

export function GanaviExpressPage() {
  useDocumentTitle(
    'Ganavi Express — GANAVI',
    'Ganavi Express is a proposed priority stitching service. Timelines are discussed per request. No delivery window is guaranteed.',
  )

  return (
    <Container as="section" className="py-16 md:py-24 lg:py-28">
      <Reveal className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="atelier-kicker">GANAVI EXPRESS / PRIORITY TAILORING CONCEPT</p>
          <h1 className="display-title mt-4 text-espresso">
            Exceptional craftsmanship. Considered timelines.
          </h1>
        </div>
        <p className="max-w-sm font-sans text-base leading-relaxed text-espresso/75 lg:col-span-4 lg:col-start-9">
          A proposed priority stitching service. The order of the work can change. The stitch does
          not. No timeframe on this page is a promise.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 className="font-display text-4xl leading-none font-medium text-espresso">
            How an enquiry moves.
          </h2>
          <ol className="mt-4">
            {steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-espresso/15 py-7">
                <span className="font-display text-4xl leading-none text-wine">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-3xl leading-none text-espresso">{step.title}</span>
                  <span className="mt-3 block font-sans text-sm leading-relaxed text-espresso/70">
                    {step.text}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5">
          <div className="atelier-arch-secondary overflow-hidden"><FrameStill frame={frames.express} className="aspect-[4/5]" /></div><p className="mt-3 text-xs text-espresso/70">Craft reference photograph, not Ganavi's workshop.</p>
        </div>
      </div>

      <div className="mt-20 grid gap-12 border-t border-espresso/10 pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl leading-none font-medium text-espresso">
            Who it is for.
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-espresso/75">
            A blouse, or a similarly contained piece, when a celebration date is already known and
            you need the atelier to consider it sooner. Heavy bridal embroidery asks for a
            different kind of time. If Express is the wrong room, the reply will say so.
          </p>
          <div className="mt-8">
            <FrameStill frame={frames.expressEdit} className="aspect-[16/10]" />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="font-display text-4xl leading-none font-medium text-espresso">
            What to include.
          </h2>
          <ul className="mt-6 grid gap-4">
            {needed.map((item) => (
              <li key={item} className="border-t border-espresso/15 pt-4 font-sans text-base text-espresso/75">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <PrimaryButton to={`${paths.enquiry}?garment=express`}>Prepare an Express enquiry</PrimaryButton>
          </div>
        </div>
      </div>
    </Container>
  )
}
