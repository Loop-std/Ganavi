/** Primary navigation labels. Change a label here, not in the header or footer. */
import type { NavItem } from '@/types/index.ts'
import { paths } from '@/routes/paths.ts'

export const primaryNav: NavItem[] = [
  { label: 'Our story', to: paths.ourStory },
  { label: 'Collections', to: paths.collections },
  { label: 'Design archive', to: paths.designArchive },
  { label: 'Bridal', to: paths.bridal },
  { label: 'Ganavi Express', to: paths.express },
  { label: 'Artisans', to: paths.artisans },
  { label: 'Contact', to: paths.contact },
]
