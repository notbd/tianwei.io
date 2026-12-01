import { cn } from '@/lib/utils'

type PageHeaderProps = {
  title: React.ReactNode
  /** The line under the title: a description, or counts and links. */
  description?: React.ReactNode
  /** Anything after it, such as navigation. */
  children?: React.ReactNode
  className?: string
}

/** Title block shared by the listing pages and the not-found page. */
export function PageHeader({ title, description, children, className }: PageHeaderProps) {
  return (
    <header className={cn('mb-12 border-b border-stone-200/30 pb-4 dark:border-stone-800/30', className)}>
      <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
        {title}
      </h1>
      {description !== undefined && (
        <p className="mt-2 text-stone-500 dark:text-stone-200">{description}</p>
      )}
      {children}
    </header>
  )
}
