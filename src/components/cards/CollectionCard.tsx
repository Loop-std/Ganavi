import { Link } from 'react-router-dom'
import type { Swatch } from '@/types/index.ts'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'
import { cn } from '@/utils/cn.ts'

type Aspect = 'portrait' | 'landscape' | 'square' | 'editorial' | 'cinema' | 'wide'

type Props = {
  title: string
  href: string
  imageAlt: string
  description?: string
  season?: string
  image?: string
  objectPosition?: string
  aspect?: Aspect
  tone?: Swatch
  className?: string
}

export function CollectionCard({
  title,
  href,
  imageAlt,
  description,
  season,
  image,
  objectPosition,
  aspect = 'portrait',
  tone = 'wine',
  className,
}: Props) {
  return (
    <article className={cn('group min-w-0', className)}>
      <Link
        to={href}
        className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-wine"
      >
        <div className="overflow-hidden">
          <div className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]">
            <EditorialImage
              src={image}
              alt={imageAlt}
              tone={tone}
              aspect={aspect}
              objectPosition={objectPosition}
            />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-t border-espresso/15 pt-3">
          <h2 className="min-w-0 font-display text-3xl leading-none font-medium text-espresso transition-colors duration-300 group-hover:text-wine md:text-4xl">
            {title}
          </h2>
          {season ? <p className="font-sans text-sm text-espresso/60">{season}</p> : null}
        </div>
        {description ? (
          <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-espresso/70">{description}</p>
        ) : null}
        <span className="mt-4 inline-flex min-h-11 items-center font-sans text-sm text-espresso underline decoration-espresso/30 underline-offset-[6px] transition-colors duration-300 group-hover:text-wine group-hover:decoration-wine">
          Explore
        </span>
      </Link>
    </article>
  )
}
