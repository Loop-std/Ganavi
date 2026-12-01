import { frames } from '@/data/images.ts'
import { paths } from '@/routes/paths.ts'
import { Container } from '@/components/layout/Container.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'

const chapters = [
  { title: '01 / The cloth', text: 'Every piece begins with a conversation about fabric, occasion and silhouette.', frame: frames.cloth },
  { title: '02 / The hand', text: 'Handwork and machine work bring texture, detail and structure to the design.', frame: frames.artisans },
  { title: '03 / The finishing', text: 'Fitting and finishing bring the individual elements together into a garment.', frame: frames.craftFinishing },
]

export function ArtisansSection() {
  return (
    <section id="craft-story" className="atelier-craft scroll-mt-32 bg-wine text-ivory">
      <Container className="py-20 md:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="atelier-kicker atelier-kicker-light">THE ART OF GANAVI / THE CRAFT</p>
          <h2 className="mt-5 font-display text-5xl leading-none md:text-7xl">From a single thread,<br /> <em>something personal.</em></h2>
          <p className="mx-auto mt-6 max-w-lg text-ivory/85">A tribute to the skilled hands behind bespoke fashion, from the first design conversation to the final stitch.</p>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-7">
          {chapters.map((chapter, i) => (
            <Reveal key={chapter.title} className={i === 1 ? 'md:mt-12' : undefined}>
              <div className="atelier-craft-image"><EditorialImage src={chapter.frame.src} alt={chapter.frame.alt} aspect="portrait" objectPosition={'position' in chapter.frame ? chapter.frame.position : undefined} /></div>
              <p className="mt-5 font-display text-3xl text-ivory">{chapter.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">{chapter.text}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-ivory/75">Reference photographs illustrating the craft, not Ganavi artisans or commissions.</p>
        <div className="mt-9 text-center"><SecondaryButton to={paths.artisans} className="atelier-light-button">Explore craftsmanship</SecondaryButton></div>
      </Container>
    </section>
  )
}
