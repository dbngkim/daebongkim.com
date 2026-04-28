import Link from 'next/link'
import { works } from '@/lib/data'

export const metadata = {
  title: 'Work — Daebong Kim',
}

export default function WorkPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-3 gap-0.5">
        {works.map((work) => (
          <Link key={work.id} href={`/work/${work.id}`} className="group block">
            <div className="relative overflow-hidden">
              <div
                className="aspect-[4/3] w-full transition-opacity group-hover:opacity-90"
                style={{ backgroundColor: work.color }}
              />
            </div>
            <div className="pt-2 pb-5 px-0.5">
              <p className="text-xs tracking-widest text-gray-400 group-hover:text-black transition-colors">
                {work.title.toUpperCase()}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
