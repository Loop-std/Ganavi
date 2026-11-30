import { brand } from '@/data/brand.ts'
import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { ConfirmNote } from '@/components/ui/ConfirmNote.tsx'
import { FrameStill } from '@/components/ui/FrameStill.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { cn } from '@/utils/cn.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

const chapters = brand.artisans.chapters.map((chapter) => ({
  title: chapter.title,
  text: chapter.text,
  flip: 'flip' in chapter && chapter.flip,
  frame: frames[chapter.image],
}))

const profiles = brand.artisans.profiles

export function ArtisansPage() {
  useDocumentTitle(
    'Artisans — GANAVI',
    'The craft behind Ganavi: embroidery, construction, stitching and cloth. Individual artisan names are not published until confirmed.',
  )

  return (
    <>
      <Container as="section" className="pt-16 pb-10 md:pt-24">
        <Reveal>
          <p className="font-sans text-sm tracking-[0.16em] text-wine">ARTISANS</p>
          <h1 className="display-title mt-4 max-w-3xl text-espresso">
            The hands behind every detail.
          </h1>
        </Reveal>
      </Container>
      <ImageReveal>
        <FrameStill frame={frames.artisans} priority className="h-[48vh] md:h-[62vh]" />
      </ImageReveal>
      <Container className="pt-6">
        <p className="max-w-xl font-sans text-sm leading-relaxed text-espresso/60">
          {brand.artisans.disclaimer}
        </p>
      </Container>

      <Container as="section" className="py-16 md:py-24">
        <div className="grid gap-20">
          {chapters.map((chapter) => (
            <Reveal key={chapter.title} className="grid items-end gap-6 md:grid-cols-12">
              <div className={cn('md:col-span-7', chapter.flip && 'md:col-start-6')}>
                <FrameStill frame={chapter.frame} className="aspect-[16/10]" />
              </div>
              <div
                className={cn(
                  'md:col-span-4',
                  chapter.flip ? 'md:col-start-1 md:row-start-1' : 'md:col-start-9',
                )}
              >
                <h2 className="font-display text-4xl leading-none font-medium text-espresso">
                  {chapter.title}
                </h2>
                <p className="mt-4 font-sans text-base leading-relaxed text-espresso/75">{chapter.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <section className="border-t border-espresso/10">
        <Container className="py-20 md:py-28">
          <Reveal>
            <h2 className="font-display text-4xl leading-none font-medium text-espresso md:text-5xl">
              Stories, ready to be written.
            </h2>
            <div className="mt-8 max-w-xl">
              <ConfirmNote>{brand.artisans.pendingNote}</ConfirmNote>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {profiles.map((profile) => (
                <article key={profile.role} className="border-t border-espresso/15 pt-5">
                  <h3 className="font-display text-3xl leading-none text-espresso">{profile.role}</h3>
                  <p className="mt-3 font-sans text-sm text-wine">{brand.artisans.namePending}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-espresso/70">{profile.note}</p>
                </article>
              ))}
            </div>
            <div className="mt-12">
              <PrimaryButton to={paths.enquiry}>Enquire about a piece</PrimaryButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
