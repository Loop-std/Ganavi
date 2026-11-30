import type { Swatch } from '@/types/index.ts'
import { cn } from '@/utils/cn.ts'

const aspects = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
  editorial: 'aspect-[4/5]',
  cinema: 'aspect-[2/3]',
  wide: 'aspect-[5/3]',
} as const

const intrinsic = {
  portrait: [900, 1200],
  landscape: [1600, 1000],
  square: [1200, 1200],
  editorial: [960, 1200],
  cinema: [800, 1200],
  wide: [1500, 900],
} as const satisfies Record<keyof typeof aspects, [number, number]>

const panels: Record<Swatch, string> = {
  wine: 'bg-wine',
  espresso: 'bg-espresso',
  dusty: 'bg-dusty',
}

const accents: Record<Swatch, string> = {
  wine: 'bg-dusty',
  espresso: 'bg-wine',
  dusty: 'bg-espresso',
}

type Props = {
  alt: string
  src?: string
  aspect?: keyof typeof aspects
  tone?: Swatch
  className?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  objectPosition?: string
}

export function EditorialImage({
  alt,
  src,
  aspect = 'portrait',
  tone = 'wine',
  className,
  loading = 'lazy',
  fetchPriority,
  objectPosition,
}: Props) {
  return (
    <figure className={cn('relative m-0 overflow-hidden bg-ivory', aspects[aspect], className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          width={intrinsic[aspect][0]}
          height={intrinsic[aspect][1]}
          sizes="(min-width: 1280px) 40rem, (min-width: 640px) 50vw, 100vw"
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          style={objectPosition ? { objectPosition } : undefined}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0">
          <div aria-hidden="true" className="absolute inset-0 bg-ivory">
            <div className={cn('absolute top-[8%] right-[6%] bottom-[10%] left-[26%]', panels[tone])} />
            <div className={cn('absolute top-[18%] left-[7%] h-[24%] w-[28%]', accents[tone])} />
            <div className="absolute bottom-[16%] left-[8%] h-px w-[18%] bg-gold" />
          </div>
          <span className="sr-only">{alt}</span>
        </div>
      )}
    </figure>
  )
}
