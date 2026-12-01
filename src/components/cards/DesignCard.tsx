import { Link } from 'react-router-dom'
import type { Swatch } from '@/types/index.ts'
import { EditorialImage } from '@/components/ui/EditorialImage.tsx'

type Aspect = 'portrait' | 'landscape' | 'square' | 'editorial' | 'cinema' | 'wide'

type Props = {
  title: string
  href: string
  code: string
  category: string
  description?: string
  imageAlt: string
  image?: string
  objectPosition?: string
  tone?: Swatch
  aspect?: Aspect
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
}

export function DesignCard({
  title,
  href,
  code,
  category,
  description,
  imageAlt,
  image,
  objectPosition,
  tone = 'wine',
  aspect = 'editorial',
  loading = 'lazy',
  fetchPriority,
}: Props) {
  return (
    <article className="group min-w-0">
      <Link
        to={href}
        className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-wine"
      >
        <div className="atelier-collection-image overflow-hidden">
          <div className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]">
            <EditorialImage
              src={image}
              alt={imageAlt}
              tone={tone}
              aspect={aspect}
              objectPosition={objectPosition}
              loading={loading}
              fetchPriority={fetchPriority}
            />
          </div>
        </div>
        <div className="mt-4 border-t border-espresso/15 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-sans text-sm text-wine">{code}</p>
            <p className="font-sans text-sm text-espresso/70">{category}</p>
          </div>
          <h2 className="mt-2 min-w-0 font-display text-3xl leading-none font-medium text-espresso transition-colors duration-300 group-hover:text-wine">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-espresso/70">{description}</p>
          ) : null}
          <p className="mt-4 font-sans text-sm tracking-[0.08em] text-wine uppercase">Explore study <span aria-hidden="true">↗</span></p>
        </div>
      </Link>
    </article>
  )
}
