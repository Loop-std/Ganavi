import { Container } from '@/components/layout/Container.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import contemporaryVideo from '@/assets/videos/motion-edit/contemporary-black-blouse.mp4'
import contemporaryPoster from '@/assets/videos/motion-edit/contemporary-black-blouse.webp'
import bridalVideo from '@/assets/videos/motion-edit/bridal-blue-embroidery.mp4'
import bridalPoster from '@/assets/videos/motion-edit/bridal-blue-embroidery.webp'

const films = [
  {
    title: 'The contemporary muse',
    label: '01 / THE MODERN EDIT',
    description: 'A black embellished blouse, ivory drape and sculptural detailing.',
    src: contemporaryVideo,
    poster: contemporaryPoster,
  },
  {
    title: 'The bridal reverie',
    label: '02 / THE BRIDAL EDIT',
    description: 'Blue and gold embroidery, traditional jewellery and intricate detailing.',
    src: bridalVideo,
    poster: bridalPoster,
  },
]

export function MotionEditSection() {
  return (
    <section aria-labelledby="motion-edit-heading" className="border-t border-gold/30 bg-ivory">
      <Container className="py-20 md:py-28 lg:py-32">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="atelier-kicker mb-5">THE HOUSE OF GANAVI / IN MOTION</p>
            <h2 id="motion-edit-heading" className="font-display text-5xl leading-[0.95] font-medium tracking-[-0.02em] text-espresso md:text-6xl lg:text-7xl">
              Elegance, <em>in motion.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-sans text-base leading-relaxed text-espresso/75">
              A closer look at silhouette, embroidery and the way a garment moves.
            </p>
            <p className="mt-4 font-sans text-xs text-wine">Reference films for private design review — not Ganavi commissions. Publication rights unverified.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
            {films.map((film) => (
              <figure key={film.label} className="min-w-0">
                <div className="overflow-hidden border border-gold/40 p-1.5">
                  <video
                    className="block aspect-[9/16] w-full bg-espresso object-contain focus-visible:outline focus-visible:outline-2 focus-visible:outline-wine"
                    src={film.src}
                    poster={film.poster}
                    aria-label={`${film.title}. ${film.description} Silent reference film.`}
                    controls
                    playsInline
                    preload="none"
                    muted
                  />
                </div>
                <figcaption className="mt-5">
                  <p className="atelier-kicker">{film.label}</p>
                  <h3 className="mt-3 font-display text-3xl font-medium text-espresso md:text-4xl">{film.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-espresso/75">{film.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
