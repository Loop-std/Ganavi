/**
 * The only place photograph files are imported.
 *
 * PLACEHOLDER: every entry below is an illustrative editorial reference, not Ganavi
 * customer work, a named artisan, or a completed commission. Credits are
 * in src/assets/images/editorial/credits.json.
 *
 * To use a real Ganavi photograph, replace the file in the folder named
 * by `usage` (or drop a new file beside it) and change the import in this
 * file only. Then rewrite `alt`, set `placeholder` to false, and remove
 * that file from the footer credit once none of the stand-ins remain.
 *
 * Logo: add the file under src/assets/images/brand/ and assign `brandLogo`.
 * While it is null, the header keeps the typed GANAVI wordmark.
 */

import ganaviLogo from '@/assets/images/brand/ganavi-logo.webp'
import ganaviEmblem from '@/assets/images/brand/ganavi-emblem.webp'
import heroPhoto from '@/assets/images/editorial-v3/hero-couture.webp'
import introPhoto from '@/assets/images/editorial-v3/introduction-embroidery.webp'
import signaturePhoto from '@/assets/images/editorial-v3/collection-signature.webp'
import bridalEditPhoto from '@/assets/images/editorial-v3/collection-bridal.webp'
import pinterestEditPhoto from '@/assets/images/editorial-v3/collection-pinterest.webp'
import expressEditPhoto from '@/assets/images/editorial-v3/collection-express.webp'
import heritagePhoto from '@/assets/images/editorial-v3/collection-heritage.webp'
import reimaginedPhoto from '@/assets/images/editorial-v3/collection-reimagined.webp'
import everydayPhoto from '@/assets/images/editorial-v3/collection-everyday.webp'
import bridalFeaturePhoto from '@/assets/images/editorial-v3/bridal-feature.webp'
import referencePhoto from '@/assets/images/editorial-v3/inspiration-reference.webp'
import clothPhoto from '@/assets/images/editorial-v3/craft-cloth.webp'
import finishedPhoto from '@/assets/images/editorial-v3/inspiration-finished.webp'
import archiveYokePhoto from '@/assets/images/editorial-v3/archive-yoke.webp'
import archiveSleevePhoto from '@/assets/images/editorial-v3/archive-sleeve.webp'
import archiveBackPhoto from '@/assets/images/editorial-v3/archive-back.webp'
import archiveFieldPhoto from '@/assets/images/editorial-v3/archive-embroidery.webp'
import artisansPhoto from '@/assets/images/editorial-v3/craft-hand.webp'
import craftFinishingPhoto from '@/assets/images/editorial-v3/craft-finishing.webp'
import expressPhoto from '@/assets/images/editorial-v2/express.jpg'

export type SiteImage = {
  src: string
  alt: string
  /** Where this frame is used, so a replacement lands in the right slot. */
  usage: string
  /** Focal point. Passed to object-position. */
  position?: string
  /** Focal point from the lg breakpoint. Homepage hero only. */
  positionLarge?: string
  /** True until an approved Ganavi photograph replaces the file. */
  placeholder: boolean
}

export type Frame = Pick<SiteImage, 'src' | 'alt' | 'position'>

function plate(
  src: string,
  alt: string,
  usage: string,
  position?: string,
  positionLarge?: string,
): SiteImage {
  return {
    src,
    alt: `${alt} Reference photograph. Not a Ganavi client, artisan, or completed garment.`,
    usage,
    position,
    positionLarge,
    placeholder: true,
  }
}

export const images = {
  hero: plate(
    heroPhoto,
    'Red silk saree portrait in a warmly lit heritage-inspired interior.',
    'hero editorial reference; replace with approved Ganavi photography.',
    'center 38%',
  ),
  intro: plate(
    introPhoto,
    'Wine and gold embroidered blouse arranged on champagne fabric.',
    'intro editorial reference; replace with approved Ganavi photography.',
    'center 48%',
  ),
  signature: plate(
    signaturePhoto,
    'Black sculptural neckline blouse with ornate multicolour metallic embroidery.',
    'signature editorial reference; replace with approved Ganavi photography.',
    'center 38%',
  ),
  bridalEdit: plate(
    bridalEditPhoto,
    'Gold saree bridal portrait in a heritage-inspired setting.',
    'bridalEdit editorial reference; replace with approved Ganavi photography.',
    'center 30%',
  ),
  pinterestEdit: plate(
    pinterestEditPhoto,
    'Ivory embroidered blouse with a deep back neckline, seen in profile.',
    'pinterestEdit editorial reference; replace with approved Ganavi photography.',
    'center 36%',
  ),
  expressEdit: plate(
    expressEditPhoto,
    'Wine silk blouse with a gold border displayed on a dress form.',
    'expressEdit editorial reference; replace with approved Ganavi photography.',
    'center 48%',
  ),
  heritage: plate(
    heritagePhoto,
    'Rich red blouse with dense figurative and floral metallic embroidery.',
    'heritage editorial reference; replace with approved Ganavi photography.',
    'center 48%',
  ),
  reimagined: plate(
    reimaginedPhoto,
    'Contemporary red embroidered corset-style blouse with a traditional drape.',
    'reimagined editorial reference; replace with approved Ganavi photography.',
    'center 42%',
  ),
  everyday: plate(
    everydayPhoto,
    'Ivory saree and ornate blouse in a muted editorial portrait.',
    'everyday editorial reference; replace with approved Ganavi photography.',
    'center 38%',
  ),
  bridalFeature: plate(
    bridalFeaturePhoto,
    'Red bridal lehenga with elaborate embroidery in a sandstone courtyard.',
    'bridalFeature editorial reference; replace with approved Ganavi photography.',
    'center 35%',
  ),
  reference: plate(
    referencePhoto,
    'Fashion design sketch in progress beside embroidered textile samples.',
    'reference editorial reference; replace with approved Ganavi photography.',
    'center 48%',
  ),
  cloth: plate(
    clothPhoto,
    'Deep teal and wine textiles with ornate gold borders.',
    'cloth editorial reference; replace with approved Ganavi photography.',
    'center 50%',
  ),
  finished: plate(
    finishedPhoto,
    'Pink embroidered couture outfit styled beside heritage stone columns.',
    'finished editorial reference; replace with approved Ganavi photography.',
    'center 38%',
  ),
  archiveYoke: plate(
    archiveYokePhoto,
    'Ivory embellished V-neck blouse displayed on a dress form.',
    'archiveYoke editorial reference; replace with approved Ganavi photography.',
    'center 40%',
  ),
  archiveSleeve: plate(
    archiveSleevePhoto,
    'Champagne beaded blouse with sheer embellished statement sleeves.',
    'archiveSleeve editorial reference; replace with approved Ganavi photography.',
    'center 40%',
  ),
  archiveBack: plate(
    archiveBackPhoto,
    'Wine blouse with gold floral embroidery and a large open back on a dress form.',
    'archiveBack editorial reference; replace with approved Ganavi photography.',
    'center 45%',
  ),
  archiveField: plate(
    archiveFieldPhoto,
    'Red and gold blouse back with figurative embroidery on a mannequin.',
    'archiveField editorial reference; replace with approved Ganavi photography.',
    'center 50%',
  ),
  artisans: plate(
    artisansPhoto,
    'Gloved hands working with gold thread on fabric stretched over a frame.',
    'artisans editorial reference; replace with approved Ganavi photography.',
    'center 50%',
  ),
  craftFinishing: plate(
    craftFinishingPhoto,
    'Wine blouse with dense gold floral embellishment on a mannequin.',
    'Finishing editorial reference; replace with approved Ganavi photography.',
    'center 43%',
  ),
  express: plate(
    expressPhoto,
    'Tailoring workspace with hands pinning fabric.',
    'express editorial reference; replace with approved Ganavi photography.',
    'center 50%',
  ),
} as const satisfies Record<string, SiteImage>

/** Same catalog, under the name older components already use. */
export const frames = images

/** Approved Ganavi brand artwork supplied by the client. */
export const brandLogo: SiteImage = {
  src: ganaviLogo,
  alt: 'Ganavi Boutique',
  usage: 'Approved full brand identity',
  placeholder: false,
}

/** Compact crop of the approved artwork; not a separate redesigned logo. */
export const brandEmblem = ganaviEmblem

/** Editorial reference photography; not Ganavi commissions or endorsements. */
export const photoCredit =
  'User-supplied editorial references and one Pexels reference are for private design discussion only. Rights for the supplied images are unverified; do not publish them without clearance. These photographs do not depict Ganavi clients, artisans or completed commissions. Archive images illustrate visual mood, not the exact listed specifications. Original Ganavi photographs will replace these references before the public launch.'
