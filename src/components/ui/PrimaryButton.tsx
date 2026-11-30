import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn.ts'
import { buttonBase } from './buttonStyles.ts'

type Props = {
  children: ReactNode
  className?: string
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
}

export function PrimaryButton({
  children,
  className,
  to,
  href,
  type = 'button',
  disabled,
  onClick,
}: Props) {
  const classes = cn(buttonBase, 'bg-wine text-ivory hover:bg-wine-ink', className)

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
