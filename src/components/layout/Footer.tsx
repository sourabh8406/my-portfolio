import { portfolio } from '@/data/portfolio'
import { SocialLinks } from '@/components/ui/SocialLinks'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{portfolio.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{portfolio.footerTagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <p className="container-page mt-8 text-xs text-faint">
        © 2026 {portfolio.name}. All rights reserved.
      </p>
    </footer>
  )
}
