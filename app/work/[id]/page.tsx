import { works, prints } from '@/lib/data'
import Link from 'next/link'
import LikeButton from '@/components/LikeButton'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return works.map((w) => ({ id: w.id }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const work = works.find((w) => w.id === params.id)
  return { title: `${work?.title} — Daebong Kim` }
}

export default function WorkDetailPage({ params }: { params: { id: string } }) {
  const work = works.find((w) => w.id === params.id)
  if (!work) notFound()

  const print = prints.find((p) => p.workId === work.id)
  const related = works.filter((w) => w.id !== work.id).slice(0, 3)

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-[1fr_300px] gap-12">

        {/* Left — images */}
        <div>
          <div
            className="w-full aspect-[4/3] rounded-sm mb-3"
            style={{ backgroundColor: work.color }}
          />
          <div className="flex items-center justify-between mb-8">
            <span className="text-xs text-gray-400 tracking-widest">{work.category}</span>
            <LikeButton workId={work.id} initialCount={24} />
          </div>
        </div>

        {/* Right — details */}
        <div>
          <h1 className="text-xl font-medium tracking-wide mb-1">{work.title.toUpperCase()}</h1>
          <p className="text-xs text-gray-400 tracking-widest mb-6">{work.date}</p>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">{work.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-8">
            {work.tags.map((tag) => (
              <span key={tag} className="text-xs text-gray-400">{tag}</span>
            ))}
          </div>

          {/* Print purchase */}
          {print && (
            <div className="border border-gray-200 rounded p-4 mb-6">
              <p className="text-xs tracking-widest text-gray-400 mb-3 border-b border-gray-100 pb-2">
                FINE ART PRINT
              </p>
              <div
                className="w-full aspect-video rounded mb-3"
                style={{ backgroundColor: print.color }}
              />
              <p className="text-sm font-medium mb-0.5">{print.name}</p>
              <p className="text-xs text-gray-400 mb-3">{print.size} · {print.material}</p>
              <div className="flex items-center justify-between">
                <span className="text-base font-medium">
                  ₩{print.price.toLocaleString()}
                </span>
                <Link
                  href="/shop"
                  className="text-xs tracking-widest border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors"
                >
                  구매하기
                </Link>
              </div>
            </div>
          )}

          {/* Back */}
          <Link href="/work" className="text-xs text-gray-400 hover:text-black transition-colors tracking-widest">
            ← ALL WORK
          </Link>
        </div>
      </div>

      {/* Related */}
      <div className="mt-16 pt-10 border-t border-gray-100">
        <p className="text-xs tracking-widest text-gray-400 mb-6">MORE WORK</p>
        <div className="grid grid-cols-3 gap-0.5">
          {related.map((w) => (
            <Link key={w.id} href={`/work/${w.id}`} className="group block">
              <div
                className="aspect-[4/3] group-hover:opacity-90 transition-opacity"
                style={{ backgroundColor: w.color }}
              />
              <p className="text-xs tracking-widest text-gray-400 pt-2 pb-4 group-hover:text-black transition-colors">
                {w.title.toUpperCase()}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
