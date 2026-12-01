import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type ExternalLinkProps = ComponentProps<'a'> & {
  href: string
  children: React.ReactNode
}

export function ExternalLink({
  href,
  className,
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'text-stone-600 hover:text-stone-800 dark:text-stone-300 dark:hover:text-stone-100',
        // color only: transition-colors would also fade the focus ring in
        'transition-[color] duration-200',
        'underline',
        className,
      )}
    >
      {children}
    </a>
  )
}
