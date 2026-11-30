import type { ReactNode } from 'react'

type Props = {
  title?: string
  children: ReactNode
}

export function ConfirmNote({ title = 'To be confirmed', children }: Props) {
  return (
    <aside className="border-t border-gold/70 pt-4">
      <p className="font-sans text-sm text-wine">{title}</p>
      <div className="mt-2 max-w-md font-sans text-sm leading-relaxed text-espresso/75">{children}</div>
    </aside>
  )
}
