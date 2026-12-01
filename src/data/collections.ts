/**
 * Collection copy and the frames each edit uses.
 *
 * PLACEHOLDER: gallery photographs are the stand-ins in src/data/images.ts.
 * They are references for a conversation, not finished Ganavi stock.
 * Replace a picture by editing the image catalog, not this layout.
 */
import type { Collection } from '@/types/index.ts'
import { frames } from '@/data/images.ts'

export const collections: Collection[] = [
  {
    slug: 'ganavi-signature',
    title: 'Ganavi Signature',
    season: 'Blouses',
    excerpt: 'Exclusive designer blouses.',
    summary:
      'Designer blouses cut to the wearer, with hand-finished necks, considered sleeves and cloth chosen for the person rather than the rail.',
    story: [
      'The signature edit begins with the blouse. Neck, back, sleeve and cloth are decided with the person who will wear it, then cut once.',
      'The photographs here are references for that conversation. They are not a set of finished Ganavi blouses in stock sizes.',
    ],
    gallery: [
      {
        src: frames.cloth.src,
        alt: frames.cloth.alt,
        position: frames.cloth.position,
        caption: 'Embellished silk styling reference.',
      },
      {
        src: frames.archiveYoke.src,
        alt: frames.archiveYoke.alt,
        position: frames.archiveYoke.position,
        caption: 'A blouse styling reference for the consultation.',
      },
      {
        src: frames.archiveSleeve.src,
        alt: frames.archiveSleeve.alt,
        position: frames.archiveSleeve.position,
        caption: 'A close-up study of embroidery and garment details.',
      },
    ],
    relatedDesignIds: ['gnv-001', 'gnv-002'],
    image: frames.signature.src,
    imageAlt: frames.signature.alt,
    imagePosition: frames.signature.position,
    tone: 'wine',
  },
  {
    slug: 'the-bridal-edit',
    title: 'The Bridal Edit',
    season: 'Wedding',
    excerpt: 'Bridal and wedding garments.',
    summary:
      'Bridal and wedding garments developed through fittings, from the first drape to the last embroidery, made for one celebration.',
    story: [
      'A bridal garment is shaped around the celebration, the cloth and the person. Saree, lehenga or blouse, the piece is commissioned, not chosen from a package.',
      'No bridal price, package or delivery date is set on this page. Those are discussed only after the design is known.',
    ],
    gallery: [
      {
        src: frames.bridalFeature.src,
        alt: frames.bridalFeature.alt,
        position: frames.bridalFeature.position,
        caption: 'A bridal silhouette reference.',
      },
      {
        src: frames.reference.src,
        alt: frames.reference.alt,
        position: frames.reference.position,
        caption: 'Design sketch beside embroidered textile samples.',
      },
      {
        src: frames.archiveField.src,
        alt: frames.archiveField.alt,
        position: frames.archiveField.position,
        caption: 'Red and gold embroidered blouse back inspiration.',
      },
    ],
    relatedDesignIds: ['gnv-003', 'gnv-004'],
    image: frames.bridalEdit.src,
    imageAlt: frames.bridalEdit.alt,
    imagePosition: frames.bridalEdit.position,
    tone: 'espresso',
  },
  {
    slug: 'the-pinterest-edit',
    title: 'The Pinterest Edit',
    season: 'Reference',
    excerpt: 'Contemporary, reference-inspired customization.',
    summary:
      'A contemporary edit for clients who arrive with a photograph, a sketch or a detail. The reference is discussed, then cut and finished for one person.',
    story: [
      'Bring the image that started the idea. The atelier looks at what should remain and what should change for your cloth, your neckline and your arm.',
      'This is a conversation with a maker. It is not an automated design, and the reference is not copied as a finished Ganavi garment.',
    ],
    gallery: [
      {
        src: frames.finished.src,
        alt: frames.finished.alt,
        position: frames.finished.position,
        caption: 'A pink silk styling reference.',
      },
      {
        src: frames.cloth.src,
        alt: frames.cloth.alt,
        position: frames.cloth.position,
        caption: 'Embellished silk styling reference.',
      },
      {
        src: frames.reference.src,
        alt: frames.reference.alt,
        position: frames.reference.position,
        caption: 'Design sketch beside embroidered textile samples.',
      },
    ],
    relatedDesignIds: ['gnv-001', 'gnv-004'],
    image: frames.pinterestEdit.src,
    imageAlt: frames.pinterestEdit.alt,
    imagePosition: frames.pinterestEdit.position,
    tone: 'dusty',
  },
  {
    slug: 'ganavi-express',
    title: 'Ganavi Express',
    season: 'Priority',
    excerpt: 'Priority blouse stitching.',
    summary:
      'A proposed priority stitching service for blouses that need to move ahead of a date you already have. The order of work changes. The standard of the stitch does not. Timing is discussed once the cloth and the design are known, and is never a guaranteed delivery date.',
    story: [
      'Express is for a blouse when a date is already in the calendar and the work needs to be considered sooner. It is a change in the order of the queue, not a promise of a fixed number of days.',
      'Heavy bridal embroidery is a different kind of time. The atelier says so plainly when a request cannot be taken in that order.',
    ],
    gallery: [
      {
        src: frames.express.src,
        alt: frames.express.alt,
        position: frames.express.position,
        caption: 'Fabric preparation and tailoring reference.',
      },
      {
        src: frames.intro.src,
        alt: frames.intro.alt,
        position: frames.intro.position,
        caption: 'Bridal embroidery detail; a reference for finishing.',
      },
    ],
    relatedDesignIds: ['gnv-002'],
    image: frames.expressEdit.src,
    imageAlt: frames.expressEdit.alt,
    imagePosition: frames.expressEdit.position,
    tone: 'wine',
  },
  {
    slug: 'threads-of-heritage',
    title: 'Threads of Heritage',
    season: 'Handwork',
    excerpt: 'Traditional handwork and embroidery.',
    summary:
      'Traditional handwork and embroidery, from phulkari and zardozi to stitches carried in the cloth itself, composed for a garment being made now.',
    story: [
      'Phulkari, kantha, zardozi and the border traditions of silk are the vocabulary. The garment they enter is made for a person living now.',
      'These images are studies of the handwork. They are not labelled as completed Ganavi commissions.',
    ],
    gallery: [
      {
        src: frames.archiveYoke.src,
        alt: frames.archiveYoke.alt,
        position: frames.archiveYoke.position,
        caption: 'A blouse styling reference for the consultation.',
      },
      {
        src: frames.archiveBack.src,
        alt: frames.archiveBack.alt,
        position: frames.archiveBack.position,
        caption: 'Back-view styling inspiration.',
      },
      {
        src: frames.artisans.src,
        alt: frames.artisans.alt,
        position: frames.artisans.position,
        caption: 'Hand embroidery in progress.',
      },
    ],
    relatedDesignIds: ['gnv-001', 'gnv-003'],
    image: frames.heritage.src,
    imageAlt: frames.heritage.alt,
    imagePosition: frames.heritage.position,
    tone: 'espresso',
  },
  {
    slug: 'ganavi-reimagined',
    title: 'Ganavi Reimagined',
    season: 'Renewal',
    excerpt: 'Transformation of old sarees and outfits.',
    summary:
      'Old sarees and outfits opened, recut and finished again. The cloth keeps its history. The garment is made for the person who will wear it next.',
    story: [
      'A saree that has already been worn can be opened and cut into a blouse, a drape or another garment. The border, the pallu and the wear in the silk are part of the design.',
      'Bring the cloth. The atelier will say what it can become, and what it should be left as.',
    ],
    gallery: [
      {
        src: frames.everyday.src,
        alt: frames.everyday.alt,
        position: frames.everyday.position,
        caption: 'Ivory saree and ornate blouse styling inspiration.',
      },
      {
        src: frames.archiveField.src,
        alt: frames.archiveField.alt,
        position: frames.archiveField.position,
        caption: 'Red and gold embroidered blouse back inspiration.',
      },
      {
        src: frames.archiveBack.src,
        alt: frames.archiveBack.alt,
        position: frames.archiveBack.position,
        caption: 'Back-view styling inspiration.',
      },
    ],
    relatedDesignIds: ['gnv-003', 'gnv-004'],
    image: frames.reimagined.src,
    imageAlt: frames.reimagined.alt,
    imagePosition: frames.reimagined.position,
    tone: 'dusty',
  },
  {
    slug: 'everyday-muse',
    title: 'Everyday Muse',
    season: 'Occasion',
    excerpt: 'Elegant everyday and occasion wear.',
    summary:
      'Elegant pieces for the days between celebrations, and for the occasions that ask for silk without a full bridal commission.',
    story: [
      'Not every garment is for a wedding. Everyday Muse is the silk, the blouse and the drape for gatherings, festivals and ordinary days that still deserve a considered cut.',
      'The pieces are still bespoke. They are simply asked to live more than once.',
    ],
    gallery: [
      {
        src: frames.finished.src,
        alt: frames.finished.alt,
        position: frames.finished.position,
        caption: 'A pink silk styling reference.',
      },
      {
        src: frames.hero.src,
        alt: frames.hero.alt,
        position: frames.hero.position,
        caption: 'Red silk saree styling inspiration.',
      },
      {
        src: frames.cloth.src,
        alt: frames.cloth.alt,
        position: frames.cloth.position,
        caption: 'Embellished silk styling reference.',
      },
    ],
    relatedDesignIds: ['gnv-002', 'gnv-004'],
    image: frames.everyday.src,
    imageAlt: frames.everyday.alt,
    imagePosition: frames.everyday.position,
    tone: 'wine',
  },
]

export function getCollection(slug: string | undefined) {
  return collections.find((item) => item.slug === slug)
}
