import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { portfolio } from '@/data/portfolio'
import { cn } from '@/lib/cn'

const items = [
  { label: 'GitHub', href: portfolio.social.github, icon: GithubIcon },
  { label: 'LinkedIn', href: portfolio.social.linkedin, icon: LinkedinIcon },
  { label: 'Email', href: portfolio.social.email, icon: Mail },
] as const

export function SocialLinks({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {items.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={label}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-ink"
          >
            <Icon size={size} strokeWidth={1.75} />
          </a>
        </li>
      ))}
    </ul>
  )
}
