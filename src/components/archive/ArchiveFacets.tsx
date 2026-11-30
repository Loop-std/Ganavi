import { facetGroups } from '@/data/archiveTaxonomy.ts'
import type { ArchiveQuery } from '@/features/archive/filterDesigns.ts'
import { fieldClass } from '@/components/forms/fieldStyles.ts'
import { cn } from '@/utils/cn.ts'

type Props = {
  query: ArchiveQuery
  onChange: (key: keyof ArchiveQuery, value: string) => void
  idPrefix?: string
}

export function ArchiveFacets({ query, onChange, idPrefix = 'archive' }: Props) {
  return (
    <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
      {facetGroups.map((group) => {
        const id = `${idPrefix}-${group.key}`
        return (
          <label key={group.key} htmlFor={id} className="block min-w-0">
            <span className="font-sans text-sm text-espresso/70">{group.label}</span>
            <select
              id={id}
              className={cn(fieldClass, 'bg-ivory')}
              value={query[group.key]}
              onChange={(event) => onChange(group.key, event.target.value)}
            >
              <option value="">Any</option>
              {group.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        )
      })}
    </div>
  )
}
