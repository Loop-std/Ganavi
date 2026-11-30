/**
 * The only place photograph files are imported.
 *
 * PLACEHOLDER: every entry below is a Wikimedia stand-in, not Ganavi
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

import ahir from '@/assets/images/collections/ahir-embroidery.jpg'
import assamSilk from '@/assets/images/collections/assam-silk.jpg'
import ghagra from '@/assets/images/collections/ghagra-museum.jpg'
import phulkari from '@/assets/images/collections/phulkari.jpg'
import varanasi from '@/assets/images/collections/varanasi-sari.jpg'
import bridalDelhi from '@/assets/images/bridal/bridal-delhi.jpg'
import lehenga from '@/assets/images/bridal/hero-lehenga.jpg'
import gurjar from '@/assets/images/archive/gurjar-embroidery.jpg'
import kanthaAntique from '@/assets/images/archive/kantha-antique.jpg'
import kanthaBengal from '@/assets/images/archive/kantha-bengal.jpg'
import kanthaCover from '@/assets/images/archive/kantha-cover.jpg'
import loom from '@/assets/images/craftsmanship/kanchi-loom.jpg'
import shawl from '@/assets/images/craftsmanship/shawl-embroidery.jpg'
import zardozi from '@/assets/images/craftsmanship/zardozi.jpg'
import zardoziCloth from '@/assets/images/artisans/zardozi-cloth.jpg'
import silkSaree from '@/assets/images/hero/silk-saree.jpg'
import brocade from '@/assets/images/textures/brocade-sari.jpg'
import silkThread from '@/assets/images/textures/silk-thread.jpg'
import sparkler from '@/assets/images/editorial/sparkler.jpg'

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
    silkSaree,
    'A woman in a purple and gold Banarasi silk saree, standing against a pale wall.',
    'Homepage hero. Replace with a Ganavi garment or boutique photograph.',
    'center 18%',
    '58% center',
  ),
  intro: plate(
    shawl,
    'Red floral embroidery worked densely across a dark cashmere shawl.',
    'Homepage introduction and Our Story. Craftsmanship close-up.',
  ),
  signature: plate(
    ghagra,
    'An embroidered blouse and ghagra arranged on a museum form.',
    'Ganavi Signature collection card.',
    'center 12%',
  ),
  bridalEdit: plate(
    bridalDelhi,
    'Red and gold wedding textiles from Delhi, seen as a close detail.',
    'The Bridal Edit collection card.',
    'center 82%',
  ),
  pinterestEdit: plate(
    ahir,
    'A geometric Ahir embroidery from Kutch in red, black and white.',
    'The Pinterest Edit collection card.',
  ),
  expressEdit: plate(
    silkThread,
    'Skeins of fine silk thread in red, gold and green.',
    'Ganavi Express collection card and Express page detail.',
    '18% 55%',
  ),
  heritage: plate(
    phulkari,
    'A phulkari embroidery from Punjab, with gold and pink silk on khadi.',
    'Threads of Heritage collection card, and Our Story handwork.',
  ),
  reimagined: plate(
    assamSilk,
    'An ivory and gold Assam silk saree laid out in full.',
    'Ganavi Reimagined collection card.',
  ),
  everyday: plate(
    varanasi,
    'A Varanasi silk saree with a gold border, displayed on a form.',
    'Everyday Muse collection card.',
  ),
  bridalFeature: plate(
    lehenga,
    'A woman wearing a sage and pink embroidered lehenga and blouse.',
    'Homepage bridal feature and the Bridal page opening.',
    'center 20%',
  ),
  reference: plate(
    zardozi,
    'A black and white study of zardozi metal embroidery.',
    'Craftsmanship study. Inspiration and bridal detail.',
  ),
  cloth: plate(
    brocade,
    'A purple and gold brocade saree border.',
    'Cloth texture. Contact page, Our Story, and collection galleries.',
  ),
  finished: plate(
    sparkler,
    'A woman in a pink silk saree at an evening celebration.',
    'Editorial stand-in for a worn silk. Not a Ganavi client.',
    'center 30%',
  ),
  archiveYoke: plate(
    gurjar,
    'Sunlit Gurjar embroidery with dense floral stitching.',
    'Design archive plate for GNV-001, the yoke study.',
  ),
  archiveSleeve: plate(
    kanthaBengal,
    'A white cloth sample with blue and red running-stitch flowers.',
    'Design archive plate for GNV-002, the sleeve study.',
    'center 40%',
  ),
  archiveBack: plate(
    kanthaAntique,
    'An eighteenth-century kantha cloth with figures, animals and geometric panels.',
    'Design archive plate for GNV-003, the back panel.',
    'center 35%',
  ),
  archiveField: plate(
    kanthaCover,
    'A Bengali kantha with a red lotus medallion and a narrative border.',
    'Design archive plate for GNV-004, the medallion field.',
  ),
  artisans: plate(
    zardoziCloth,
    'A hand stitching gold beads onto red silk.',
    'Artisan and craftsmanship pages. Not a portrait of a named Ganavi artisan.',
    '78% 55%',
  ),
  express: plate(
    loom,
    'Red and white silk warp on a Kanchipuram loom.',
    'Homepage Express band and the Ganavi Express page.',
    'center 45%',
  ),
} as const satisfies Record<string, SiteImage>

/** Same catalog, under the name older components already use. */
export const frames = images

/**
 * PLACEHOLDER: drop the approved logo in src/assets/images/brand/,
 * import it above, and replace null. Do not invent a mark here.
 */
export const brandLogo: SiteImage | null = null

/**
 * PLACEHOLDER: footer credit for the Wikimedia stand-ins.
 * Delete this sentence after every image above has placeholder: false.
 */
export const photoCredit =
  'Ovinfotech, Kritzolina, Mohit0593, Fewword, Bundleofemotions, Anilbhardwajnoida, आर्या जोशी, தீப்தி செந்தில் and Notakeyboard567 (CC BY-SA); McKay Savage and Omer123hussain (CC BY); Hiart, Daderot and Framedtwinkles (CC0); an eighteenth-century kantha in the public domain. These stand-ins are here until Ganavi’s own photographs replace them.'
