import { Link, useParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container.tsx'
import { SectionHeading } from '@/components/sections/SectionHeading.tsx'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { ImageReveal } from '@/components/ui/ImageReveal.tsx'
import { PrimaryButton } from '@/components/ui/PrimaryButton.tsx'
import { Reveal } from '@/components/ui/Reveal.tsx'
import { SecondaryButton } from '@/components/ui/SecondaryButton.tsx'
import { getCollection } from '@/data/collections.ts'
import { designs } from '@/data/archive.ts'
import { useDocumentTitle } from '@/hooks/useDocumentTitle.ts'
import { paths } from '@/routes/paths.ts'
import { cn } from '@/utils/cn.ts'

const gallerySpan = ['md:col-span-7', 'md:col-span-5 md:mt-16', 'md:col-span-8 md:col-start-3']
const galleryAspect = ['landscape', 'editorial', 'wide'] as const

export function CollectionDetailPage() {
  const { slug } = useParams()
  const collection = getCollection(slug)
  const related = collection
    ? designs.filter((design) => collection.relatedDesignIds.includes(design.id))
    : []
  const companion =
    collection?.slug === 'the-bridal-edit'
      ? { to: paths.bridal, label: 'The bridal room' }
      : collection?.slug === 'ganavi-express'
        ? { to: paths.express, label: 'About Ganavi Express' }
        : null

  useDocumentTitle(
    collection ? `${collection.title} — GANAVI` : 'Collection — GANAVI',
    collection
      ? collection.summary
      : 'This Ganavi collection is not in the current house.',
  )

  if (!collection) {
    return (
      <Container as="section" className="py-16 md:py-24 lg:py-32">
        <SectionHeading
          as="h1"
          layout="split"
          title="This collection is not on the rail"
          description="The edit you asked for is not in the current house. Return to the collections and choose another."
        />
        <div className="mt-10">
          <SecondaryButton to={paths.collections}>All collections</SecondaryButton>
        </div>
      </Container>
    )
  }

  return (
    <>
      <Container as="section" className="pt-16 md:pt-24">
        <Reveal>
          <p className="font-sans text-sm text-wine">{collection.season}</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="display-title text-espresso lg:col-span-8">
              {collection.title}
            </h1>
            <p className="max-w-sm font-sans text-base leading-relaxed text-espresso/75 lg:col-span-4">
              {collection.excerpt}
            </p>
          </div>
        </Reveal>
      </Container>

      <div className="mt-10 md:mt-14">
        <ImageReveal>
          <EditorialImage
            alt={collection.imageAlt}
            src={collection.image}
            tone={collection.tone}
            aspect="wide"
            objectPosition={collection.imagePosition}
            loading="eager"
            fetchPriority="high"
          />
        </ImageReveal>
      </div>

      <Container as="section" className="py-16 md:py-24">
        <Reveal className="grid gap-6 lg:grid-cols-12">
          <p className="font-sans text-base leading-relaxed text-espresso/75 lg:col-span-5">
            {collection.summary}
          </p>
          <div className="grid gap-4 lg:col-span-6 lg:col-start-7">
            {collection.story.map((paragraph) => (
              <p key={paragraph} className="font-sans text-base leading-relaxed text-espresso/75">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="mt-20">
          <h2 className="font-display text-4xl leading-none font-medium text-espresso md:text-5xl">
            References for this edit.
          </h2>
          <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-wine">
            Not a catalogue of finished Ganavi garments.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
            {collection.gallery.map((frame, index) => (
              <figure key={frame.caption} className={cn('min-w-0', gallerySpan[index] ?? 'md:col-span-6')}>
                <EditorialImage
                  src={frame.src}
                  alt={frame.alt}
                  aspect={galleryAspect[index] ?? 'landscape'}
                  objectPosition={frame.position}
                />
                <figcaption className="mt-3 font-sans text-sm text-espresso/60">{frame.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        {related.length > 0 ? (
          <div className="mt-20 border-t border-espresso/10 pt-12">
            <h2 className="font-display text-4xl leading-none font-medium text-espresso md:text-5xl">
              Design references.
            </h2>
            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-wine">
              Illustrative studies. Not verified Ganavi garments.
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {related.map((design) => (
                <li key={design.id}>
                  <Link
                    to={paths.design(design.id)}
                    className="group grid grid-cols-[7rem_1fr] items-center gap-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-wine"
                  >
                    <EditorialImage
                      src={design.image}
                      alt={design.imageAlt}
                      aspect="square"
                      objectPosition={design.imagePosition}
                    />
                    <span>
                      <span className="block font-sans text-sm text-wine">{design.code}</span>
                      <span className="mt-1 block font-display text-3xl leading-none text-espresso transition-colors duration-300 group-hover:text-wine">
                        {design.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-20 flex flex-col items-start gap-6 border-t border-espresso/10 pt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md font-display text-4xl leading-none text-espresso">
            Begin this edit with a note.
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton to={paths.enquiry}>Custom enquiry</PrimaryButton>
            {companion ? <SecondaryButton to={companion.to}>{companion.label}</SecondaryButton> : null}
            <SecondaryButton to={paths.collections}>All collections</SecondaryButton>
          </div>
        </div>
      </Container>
    </>
  )
}
