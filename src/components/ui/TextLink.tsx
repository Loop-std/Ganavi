import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn.ts'

type Props = {
  to: string
  children: ReactNode
  className?: string
}

export function TextLink({ to, children, className }: Props) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex min-h-11 items-center font-sans text-sm text-espresso underline decoration-espresso/30 underline-offset-[6px] transition-colors duration-300 hover:text-wine hover:decoration-wine focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-wine',
        className,
      )}
    >
      {children}
    </Link>
  )
}
