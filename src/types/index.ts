export type Swatch = 'wine' | 'espresso' | 'dusty'

export type NavItem = {
  label: string
  to: string
}

export type GalleryFrame = {
  src: string
  alt: string
  position?: string
  caption: string
}

export type Collection = {
  slug: string
  title: string
  season: string
  excerpt: string
  summary: string
  story: string[]
  gallery: GalleryFrame[]
  relatedDesignIds: string[]
  imageAlt: string
  image?: string
  imagePosition?: string
  tone: Swatch
}

export type ArchiveCategory = 'Bridal' | 'Traditional' | 'Contemporary' | 'Festive'

export type ArchiveDesign = {
  id: string
  slug: string
  code: string
  name: string
  title: string
  category: ArchiveCategory
  occasion: string
  garmentType: string
  neckline: string
  sleeveStyle: string
  backStyle: string
  embroidery: string
  fabric: string
  colour: string
  indicativeBudgetLabel?: string
  description: string
  summary: string
  imageAlt: string
  image?: string
  imagePosition?: string
  tone: Swatch
  illustrative: true
  tags: string[]
}
