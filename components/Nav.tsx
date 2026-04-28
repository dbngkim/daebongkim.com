'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/work', label: 'WORK' },
  { href: '/blog', label: 'BLOG' },
  { href: '/shop', label: 'SHOP' },
  { href: '/about', label: 'ABOUT' },
  { href: '/contact', label: 'CONTACT' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <header className="border-b border-gray-200 px-6 py-5">
      <div className="max-w-6xl mx-auto flex items-end justify-between">
        <Link href="/" className="group">
          <div className="text-base font-medium tracking-widest uppercase underline underline-offset-4 decoration-1">
            Daebong Kim
          </div>
          <div className="text-xs text-gray-400 tracking-wide mt-0.5">
            Editorial Photographer
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-1.5 text-xs tracking-widest transition-colors rounded ${
                pathname.startsWith(l.href)
                  ? 'text-black font-medium'
                  : 'text-gray-400 hover:text-black'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
