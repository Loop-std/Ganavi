import type { Frame } from '@/data/images.ts'
import { cn } from '@/utils/cn.ts'

type Props = {
  frame: Frame
  className?: string
  priority?: boolean
}

export function FrameStill({ frame, className, priority = false }: Props) {
  return (
    <img
      src={frame.src}
      alt={frame.alt}
      width={1200}
      height={1500}
      sizes="(min-width: 1024px) 42vw, 100vw"
      style={frame.position ? { objectPosition: frame.position } : undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={cn('block w-full object-cover', className)}
    />
  )
}
