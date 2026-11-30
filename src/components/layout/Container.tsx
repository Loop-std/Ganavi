import type { ReactNode } from 'react'
import { cn } from '@/utils/cn.ts'

const widths = {
  default: 'max-w-[90rem]',
  narrow: 'max-w-3xl',
  wide: 'max-w-[100rem]',
} as const

type Props = {
  as?: 'div' | 'section' | 'header' | 'footer'
  children: ReactNode
  className?: string
  size?: keyof typeof widths
}

export function Container({ as = 'div', children, className, size = 'default' }: Props) {
  const Tag = as

  return (
    <Tag className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16', widths[size], className)}>
      {children}
    </Tag>
  )
}
