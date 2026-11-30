import { brand } from '@/data/brand.ts'
import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { ConfirmNote } from '@/components/ui/ConfirmNote.tsx'
import { FrameStill } from '@/components/ui/FrameStill.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'

const people = brand.story.roles.map((person) => ({
  role: person.role,
  text: person.text,
  frame: frames[person.image],
}))

export function OurStoryPage() {
  useDocumentTitle(
    'Our story — GANAVI',
    `Ganavi is a bespoke Indian atelier at work since ${brand.story.founded}. The founder’s name and a fuller history will be added once confirmed.`,
  )

  return (
    <>
      <Container as="section" className="pt-16 pb-12 md:pt-24 md:pb-16">
        <Reveal>
          <p className="font-sans text-sm tracking-[0.16em] text-wine">OUR STORY</p>
          <h1 className="display-title mt-4 max-w-4xl text-espresso">
            More than a garment. A story of craftsmanship.
          </h1>
          <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-espresso/75">
            Ganavi is a bespoke atelier for Indian clothing made with the person who will wear it.
            A blouse, a bridal garment, a saree opened and cut again: each one starts as a
            conversation and leaves as a single piece.
          </p>
        </Reveal>
      </Container>

      <ImageReveal>
        <FrameStill
          frame={frames.intro}
          priority
          className="h-[52vh] md:h-[72vh]"
        />
      </ImageReveal>

      <Container as="section" className="py-20 md:py-28">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <p className="font-display text-[6.5rem] leading-none text-wine md:text-[9rem] lg:col-span-5">
            {brand.story.founded}
          </p>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-display text-4xl leading-none font-medium text-espresso md:text-5xl">
              At work since {brand.story.founded}.
            </h2>
            <p className="mt-6 font-sans text-base leading-relaxed text-espresso/75">
              Ganavi has been making since {brand.story.founded}. What can be said without invention is the
              practice: cloth chosen for one person, a pattern cut to that person, and finishing
              that is not rushed past the stitch.
            </p>
            <div className="mt-8">
              <ConfirmNote>{brand.story.founderNote}</ConfirmNote>
            </div>
          </div>
        </Reveal>
      </Container>

      <section className="border-t border-espresso/10">
        <Container className="py-20 md:py-28">
          <Reveal className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-4xl leading-[0.95] font-medium text-espresso md:text-6xl">
                Bespoke means it does not exist yet.
              </h2>
              <p className="mt-6 font-sans text-base leading-relaxed text-espresso/75">
                The garment is decided with you. Neckline, sleeve, the weight of the embroidery and
                the cloth are part of that decision. Nothing here is a size waiting on a rail.
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-espresso/75">
                Personalized design is that sequence, made once, for one wearing life.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ImageReveal>
                <FrameStill frame={frames.cloth} className="aspect-[4/5]" />
              </ImageReveal>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-wine text-ivory">
        <Container className="py-20 md:py-28">
          <Reveal className="max-w-3xl">
            <p className="font-display text-4xl leading-[1.05] font-medium md:text-5xl">
              Attention sits in the small places. A back opening finished by hand. A border turned
              so it lies flat. A sleeve that moves with the arm.
            </p>
          </Reveal>
        </Container>
      </section>

      <section>
        <Container className="py-20 md:py-28">
          <Reveal className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageReveal>
                <FrameStill frame={frames.heritage} className="aspect-[16/10]" />
              </ImageReveal>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="font-display text-4xl leading-[0.95] font-medium text-espresso md:text-5xl">
                Indian making, composed for now.
              </h2>
              <p className="mt-6 font-sans text-base leading-relaxed text-espresso/75">
                Zardozi, phulkari, kantha and the borders of silk are the skill the house works
                with. The silhouette is decided in the present, for a life being lived now.
                Tradition is the hand. Contemporary is the cut.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-espresso/10">
        <Container className="py-20 md:py-28">
          <Reveal>
            <h2 className="max-w-xl font-display text-4xl leading-[0.95] font-medium text-espresso md:text-6xl">
              The people behind the creations.
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-espresso/75">
              Cutters, embroiderers and finishers stand behind every piece. Their names are not
              invented here. The photographs are references for the work, not portraits of named
              Ganavi artisans.
            </p>
            <div className="mt-14 grid gap-12 md:grid-cols-3">
              {people.map((person) => (
                <article key={person.role}>
                  <FrameStill frame={person.frame} className="aspect-[4/5]" />
                  <h3 className="mt-4 font-display text-3xl leading-none text-espresso">{person.role}</h3>
                  <p className="mt-3 font-sans text-sm text-wine">{brand.artisans.namePending}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-espresso/70">{person.text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <Container as="section" className="pb-20 md:pb-28">
        <Reveal className="flex flex-col items-start gap-8 border-t border-espresso/10 pt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md font-display text-4xl leading-none text-espresso md:text-5xl">
            The collections are the next room.
          </p>
          <PrimaryButton to={paths.collections}>Explore collections</PrimaryButton>
        </Reveal>
      </Container>
    </>
  )
}
