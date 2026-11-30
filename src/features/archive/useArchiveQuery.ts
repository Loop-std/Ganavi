import { useSearchParams } from 'react-router-dom'
import { activeArchiveFilters, archiveParams, emptyArchiveQuery } from './filterDesigns.ts'
import type { ArchiveParam, ArchiveQuery } from './filterDesigns.ts'

export function useArchiveQuery() {
  const [params, setParams] = useSearchParams()
  const query: ArchiveQuery = { ...emptyArchiveQuery }

  for (const key of archiveParams) {
    query[key] = params.get(key) ?? ''
  }

  function update(patch: Partial<ArchiveQuery>) {
    const next = new URLSearchParams(params)
    for (const key of Object.keys(patch) as ArchiveParam[]) {
      const value = patch[key]?.trim() ?? ''
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true })
  }

  function clear() {
    setParams(new URLSearchParams(), { replace: true })
  }

  return { query, update, clear, active: activeArchiveFilters(query) }
}
