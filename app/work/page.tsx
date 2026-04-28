import Link from 'next/link'
import { works } from '@/lib/data'

export const metadata = { title: 'Work — Daebong Kim' }

export default function WorkPage() {
  return (
    <div className="bg-base text-ink min-h-screen">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <p className="text-xs tracking-widest text-muted mb-10 uppercase">Work</p>
        <div className="masonry">
          {works.map((work, i) => (
            <div key={work.id} className="masonry-item group">
              <Link href={`/work/${work.id}`}>
                <div
                  className={`w-full mb-3 ${i % 4 === 2 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                  style={{ backgroundColor: work.color }}
                />
                <p className="text-xs text-dim tracking-widest mb-1 uppercase">{work.category}</p>
                <h2 className="font-display text-xl font-light group-hover:text-muted transition-colors">
                  {work.title}
                </h2>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
