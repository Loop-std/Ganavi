/**
 * Approved brand language.
 *
 * PLACEHOLDER: the lines below are working atelier copy, not a founder
 * biography, a client quote, or a claim about a named person. Replace a
 * line only when Ganavi has approved the wording. Do not add testimonials,
 * customer names, awards, or artisan histories in this file.
 */

export const brand = {
  name: 'GANAVI',
  descriptor: 'Bespoke Atelier',
  philosophy: 'Rooted in craftsmanship. Reimagined for tomorrow.',
  description:
    'A contemporary Indian fashion atelier for bespoke clothing, designer blouses and bridal garments.',
  home: {
    kicker: 'GANAVI · BESPOKE ATELIER',
    title: 'Every thread tells a story.',
    lead: 'Bespoke creations. Exceptional craftsmanship. Made uniquely for you.',
  },
  story: {
    /** PLACEHOLDER: the year is the only history stated. The founder is not named. */
    founded: '2023',
    founderNote:
      'The founder’s name, and a fuller account of the first commissions, will be placed here once they are confirmed. No awards or earlier history are claimed on this page.',
    roles: [
      {
        role: 'Cutting and pattern',
        image: 'reimagined',
        text: 'The person who opens the cloth and cuts it to one body. Name, training and history are not published yet.',
      },
      {
        role: 'Embroidery',
        image: 'artisans',
        text: 'The person whose hand carries the stitch. Name, training and history are not published yet.',
      },
      {
        role: 'Finishing',
        image: 'intro',
        text: 'The person who closes the seams, the openings and the last edge. Name, training and history are not published yet.',
      },
    ],
  },
  artisans: {
    disclaimer:
      'These photographs are references for the work. They are not portraits of named Ganavi artisans.',
    pendingNote:
      'Each name and history will be added when that person and the atelier have confirmed them.',
    namePending: 'Name to be confirmed',
    chapters: [
      {
        title: 'Hand embroidery',
        text: 'Zardozi, phulkari and the stitches that sit on the surface of silk. The density is decided with the garment, not applied as a standard pattern.',
        image: 'heritage',
      },
      {
        title: 'Garment construction',
        text: 'Before the ornament, the cloth is cut. A blouse, a lehenga or a saree opened for a new life begins with that construction.',
        image: 'express',
        flip: true,
      },
      {
        title: 'Stitching and finishing',
        text: 'Seams, openings and the last edge. Finishing is where a garment either holds or gives itself away.',
        image: 'artisans',
      },
      {
        title: 'Fabric',
        text: 'Silk, brocade, tissue and the hand of an older cloth. The material leads. Embroidery follows it.',
        image: 'cloth',
        flip: true,
      },
    ],
    /** PLACEHOLDER: roles only. Do not fill name, training, or a personal history until confirmed. */
    profiles: [
      {
        role: 'Embroidery',
        note: 'A profile for the person who works the surface stitch. Name, training and personal history are not written until the atelier confirms them.',
      },
      {
        role: 'Construction',
        note: 'A profile for the person who cuts and builds the garment. Name, training and personal history are not written until the atelier confirms them.',
      },
      {
        role: 'Finishing',
        note: 'A profile for the person who closes the piece. Name, training and personal history are not written until the atelier confirms them.',
      },
    ],
  },
} as const
