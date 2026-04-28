'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const leftLinks = [
  { href: '/blog', label: 'Blog' },
  { href: '/work', label: 'Work' },
]
const rightLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  const pathname = usePathname()

  const linkClass = (href: string) =>
    `text-xs tracking-widest uppercase transition-colors ${
      pathname.startsWith(href) ? 'text-ink' : 'text-muted hover:text-ink'
    }`

  return (
    <header className="border-b border-border px-8 py-5 bg-base">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <nav className="flex items-center gap-6">
          {leftLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-display text-xl font-light tracking-[0.15em] text-ink uppercase">
            Daebong Kim
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          {rightLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
