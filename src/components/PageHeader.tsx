import { cn } from '@/lib/utils'

type PageHeaderProps = {
  title: React.ReactNode
  /** The line under the title: a description, or counts and links. */
  description?: React.ReactNode
  /** Anything after it, such as navigation. */
  children?: React.ReactNode
  className?: string
}

/**
 * Title block shared by the listing pages, the post page and the not-found page,
 * so every page's visible title is the same h1. A post body's own headings are
 * styled in MdxComponents.
 */
export function PageHeader({ title, description, children, className }: PageHeaderProps) {
  return (
    <header className={cn('mb-12 border-b border-stone-200/30 pb-4 dark:border-stone-800/30', className)}>
      <h1 className="text-2xl font-extrabold tracking-tight text-balance text-stone-900 md:text-3xl dark:text-stone-50">
        {title}
      </h1>
      {description !== undefined && (
        <p className="mt-2 text-stone-600 dark:text-stone-400">{description}</p>
      )}
      {children}
    </header>
  )
}
