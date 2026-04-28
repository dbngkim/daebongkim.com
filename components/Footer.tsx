import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-base border-t border-border px-8 py-12">
      <div className="max-w-7xl mx-auto flex items-start justify-between">
        <div className="max-w-xs">
          <p className="font-display text-lg font-light tracking-widest text-ink mb-3 uppercase">
            Daebong Kim
          </p>
          <p className="text-xs text-muted leading-relaxed">
            서울을 기반으로 활동하는 에디토리얼 & 커머셜 포토그래퍼.
            스포츠, 문화, 라이프스타일을 기록합니다.
          </p>
        </div>
        <nav className="flex gap-8 text-xs tracking-widest text-muted uppercase">
          {[
            { href: '/blog', label: 'Blog' },
            { href: '/work', label: 'Work' },
            { href: '/shop', label: 'Shop' },
            { href: '/contact', label: 'Contact' },
            { href: '/about', label: 'About' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ink transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-border flex items-center justify-between">
        <p className="text-xs text-dim">© {new Date().getFullYear()} Daebong Kim</p>
        <div className="flex gap-5 text-xs text-dim">
          <a href="https://instagram.com/daebongkim" target="_blank" rel="noopener noreferrer" className="hover:text-muted transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
