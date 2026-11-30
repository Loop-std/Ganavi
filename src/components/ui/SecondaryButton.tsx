import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn.ts'
import { buttonBase } from './buttonStyles.ts'

type Props = {
  children: ReactNode
  className?: string
  to?: string
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
}

export function SecondaryButton({
  children,
  className,
  to,
  href,
  target,
  rel,
  type = 'button',
  disabled,
  onClick,
}: Props) {
  const classes = cn(
    buttonBase,
    'border border-espresso/30 bg-transparent text-espresso hover:border-wine hover:text-wine',
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} onClick={onClick}>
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
