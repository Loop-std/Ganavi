import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/utils/cn.ts'

type Props = {
  children: ReactNode
  className?: string
}

export function ImageReveal({ children, className }: Props) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={cn('overflow-hidden', className)}>{children}</div>
  }

  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      initial={{ clipPath: 'inset(4% 0% 0% 0%)', opacity: 0.72 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
