import { NavLink } from 'react-router-dom'
import { primaryNav } from '@/data/navigation.ts'
import { cn } from '@/utils/cn.ts'

type Props = {
  className?: string
}

export function DesktopNavigation({ className }: Props) {
  return (
    <nav aria-label="Primary" className={cn('items-center justify-end gap-x-4 2xl:gap-x-7', className)}>
      {primaryNav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn(
              'relative py-2 font-sans text-[0.75rem] whitespace-nowrap text-espresso/75 transition-colors duration-300 hover:text-wine',
              'after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-wine after:transition-transform after:duration-300 hover:after:scale-x-100',
              isActive && 'text-wine after:scale-x-100',
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
