import type { ArchiveCategory } from '@/types/index.ts'

export const archiveCategories = ['Bridal', 'Traditional', 'Contemporary', 'Festive'] as const satisfies readonly ArchiveCategory[]

export const garmentTypes = [
  'Designer blouse',
  'Saree blouse',
  'Lehenga blouse',
  'Bridal blouse',
  'Saree',
  'Lehenga',
] as const

export const necklines = ['Boat', 'Sweetheart', 'Deep V', 'High neck', 'Square', 'Keyhole', 'Round', 'Scoop'] as const

export const sleeveStyles = ['Cap', 'Elbow', 'Full', 'Sleeveless', 'Puff', 'Bell', 'Three-quarter', 'Cold shoulder'] as const

export const backStyles = ['Deep U', 'Tie-back', 'Closed', 'Keyhole', 'Low square', 'Corset', 'Buttoned', 'Open'] as const

export const embroideries = ['Zardozi', 'Zari', 'Kantha', 'Phulkari', 'Aari', 'Mirror', 'Bead', 'Gota'] as const

export const colours = ['Ivory', 'Wine', 'Gold', 'Maroon', 'Sage', 'Blush', 'Black', 'Saffron'] as const

export const fabrics = [
  'Banarasi silk',
  'Tissue',
  'Brocade',
  'Organza',
  'Raw silk',
  'Velvet',
  'Georgette',
  'Chanderi',
] as const

export const occasions = ['Wedding', 'Sangeet', 'Reception', 'Festive gathering', 'Puja', 'Celebration'] as const

export type FacetKey = 'garment' | 'neckline' | 'sleeve' | 'back' | 'embroidery' | 'colour' | 'fabric' | 'occasion'

export type FacetOption = { value: string; label: string }

export function facetValue(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function optionsFrom(labels: readonly string[]): FacetOption[] {
  return labels.map((label) => ({ value: facetValue(label), label }))
}

export const categoryOptions = optionsFrom(archiveCategories)

export const facetGroups: { key: FacetKey; label: string; options: FacetOption[] }[] = [
  { key: 'garment', label: 'Garment type', options: optionsFrom(garmentTypes) },
  { key: 'neckline', label: 'Neckline', options: optionsFrom(necklines) },
  { key: 'sleeve', label: 'Sleeve pattern', options: optionsFrom(sleeveStyles) },
  { key: 'back', label: 'Back design', options: optionsFrom(backStyles) },
  { key: 'embroidery', label: 'Embroidery', options: optionsFrom(embroideries) },
  { key: 'colour', label: 'Colour', options: optionsFrom(colours) },
  { key: 'fabric', label: 'Fabric', options: optionsFrom(fabrics) },
  { key: 'occasion', label: 'Occasion', options: optionsFrom(occasions) },
]
