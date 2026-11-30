import type { ReactNode } from 'react'
import { cn } from '@/utils/cn.ts'

type Props = {
  title: string
  description?: ReactNode
  as?: 'h1' | 'h2'
  layout?: 'plain' | 'split'
  className?: string
}

export function SectionHeading({
  title,
  description,
  as = 'h2',
  layout = 'plain',
  className,
}: Props) {
  const Title = as
  const titleClass =
    'display-title min-w-0 text-espresso'

  if (layout === 'split') {
    return (
      <div className={cn('grid gap-6 md:grid-cols-12 md:items-end md:gap-8', className)}>
        <Title className={cn(titleClass, 'md:col-span-7')}>{title}</Title>
        {description ? (
          <p className="max-w-md font-sans text-base leading-relaxed text-espresso/75 md:col-span-4 md:col-start-9">
            {description}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className={className}>
      <Title className={titleClass}>{title}</Title>
      {description ? (
        <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/75">
          {description}
        </p>
      ) : null}
    </div>
  )
}
