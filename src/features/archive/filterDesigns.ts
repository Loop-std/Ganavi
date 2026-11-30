import { categoryOptions, facetGroups, type FacetKey, type FacetOption } from '@/data/archiveTaxonomy.ts'
import type { ArchiveDesign } from '@/types/index.ts'

export const archiveParams = [
  'q',
  'category',
  'garment',
  'neckline',
  'sleeve',
  'back',
  'embroidery',
  'colour',
  'fabric',
  'occasion',
] as const

export type ArchiveParam = (typeof archiveParams)[number]

export type ArchiveQuery = Record<ArchiveParam, string>

export const emptyArchiveQuery: ArchiveQuery = {
  q: '',
  category: '',
  garment: '',
  neckline: '',
  sleeve: '',
  back: '',
  embroidery: '',
  colour: '',
  fabric: '',
  occasion: '',
}

function optionsFor(key: FacetKey) {
  return facetGroups.find((group) => group.key === key)?.options ?? []
}

const facetByKey = {
  category: categoryOptions,
  garment: optionsFor('garment'),
  neckline: optionsFor('neckline'),
  sleeve: optionsFor('sleeve'),
  back: optionsFor('back'),
  embroidery: optionsFor('embroidery'),
  colour: optionsFor('colour'),
  fabric: optionsFor('fabric'),
  occasion: optionsFor('occasion'),
} as const

function chosen(value: string, options: readonly FacetOption[]) {
  if (!value) return null
  return options.find((option) => option.value === value) ?? null
}

function matches(value: string, options: readonly FacetOption[], label: string) {
  const option = chosen(value, options)
  if (!option) return true
  return option.label === label
}

export function filterDesigns(items: readonly ArchiveDesign[], query: ArchiveQuery) {
  const terms = query.q.toLowerCase().split(/\s+/).filter(Boolean)

  return items.filter((design) => {
    if (!matches(query.category, facetByKey.category, design.category)) return false
    if (!matches(query.garment, facetByKey.garment, design.garmentType)) return false
    if (!matches(query.neckline, facetByKey.neckline, design.neckline)) return false
    if (!matches(query.sleeve, facetByKey.sleeve, design.sleeveStyle)) return false
    if (!matches(query.back, facetByKey.back, design.backStyle)) return false
    if (!matches(query.embroidery, facetByKey.embroidery, design.embroidery)) return false
    if (!matches(query.colour, facetByKey.colour, design.colour)) return false
    if (!matches(query.fabric, facetByKey.fabric, design.fabric)) return false
    if (!matches(query.occasion, facetByKey.occasion, design.occasion)) return false
    if (terms.length === 0) return true

    const haystack = [
      design.name,
      design.code,
      design.description,
      design.summary,
      design.category,
      design.garmentType,
      design.neckline,
      design.sleeveStyle,
      design.backStyle,
      design.embroidery,
      design.fabric,
      design.colour,
      design.occasion,
      ...design.tags,
    ]
      .join(' ')
      .toLowerCase()

    return terms.every((term) => haystack.includes(term))
  })
}

export function facetLabel(key: ArchiveParam, value: string) {
  if (key === 'q') return `Search: ${value}`
  if (key === 'category') return chosen(value, facetByKey.category)?.label ?? value
  const group = facetGroups.find((item) => item.key === (key as FacetKey))
  return group ? (chosen(value, group.options)?.label ?? value) : value
}

export function activeArchiveFilters(query: ArchiveQuery) {
  return archiveParams.flatMap((key) => {
    const value = query[key].trim()
    if (!value) return []
    return [{ key, value, label: facetLabel(key, value) }]
  })
}
