import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  href?: string
  external?: boolean
  download?: boolean | string
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    'bg-linear-to-r from-blue-500 to-violet-500 text-white shadow-[0_0_24px_rgb(59_130_246/0.22)] hover:brightness-110',
  secondary:
    'border border-line bg-elevated/80 text-ink hover:border-accent/50 hover:bg-elevated',
  ghost: 'text-muted hover:text-ink hover:bg-white/5',
  outline:
    'border border-accent/40 text-ink hover:bg-accent/10',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-50'

export function Button({
  variant = 'primary',
  href,
  external,
  download,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className)

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
