import Link from 'next/link'
import { works, posts } from '@/lib/data'

export default function Home() {
  const hero = posts[0]
  const hero2 = works[1]
  const allItems = [
    ...posts.slice(1),
    ...works.slice(0, 5),
  ]

  return (
    <div className="bg-base text-ink">

      {/* Masonry grid — top */}
      <section className="max-w-7xl mx-auto px-8 pt-12 pb-0">
        <div className="masonry">
          {allItems.map((item, i) => {
            const isPost = 'excerpt' in item
            const href = isPost ? `/blog/${item.id}` : `/work/${item.id}`
            const title = item.title
            const sub = isPost ? (item as typeof posts[0]).excerpt : (item as typeof works[0]).category
            const date = item.date
            const category = isPost ? (item as typeof posts[0]).category : (item as typeof works[0]).category

            return (
              <div key={item.id + i} className="masonry-item group">
                <Link href={href}>
                  <div
                    className={`w-full mb-3 ${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                    style={{ backgroundColor: item.color }}
                  />
                  <p className="text-xs text-dim uppercase tracking-widest mb-1">{date}</p>
                  <h3 className="font-display text-2xl font-light leading-snug mb-2 group-hover:text-muted transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mb-3 line-clamp-2">{sub}</p>
                  <span className="text-xs text-muted underline underline-offset-4 group-hover:text-ink transition-colors">
                    Read More
                  </span>
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      {/* Hero 1 — 16:9 */}
      <section className="max-w-7xl mx-auto px-8 py-10">
        <div className="relative w-full aspect-video overflow-hidden">
          <div
            className="absolute inset-0 w-full h-full"
            style={{ backgroundColor: hero.color, filter: 'brightness(0.5)' }}
          />
          <div className="absolute inset-0 flex flex-col justify-end px-10 pb-10">
            <p className="text-xs tracking-widest text-ink/60 mb-3 uppercase">{hero.category}</p>
            <h2 className="font-display text-5xl font-light leading-tight mb-4 max-w-2xl">
              {hero.title}
            </h2>
            <p className="text-sm text-ink/70 mb-7 max-w-md leading-relaxed">{hero.excerpt}</p>
            <Link
              href={`/blog/${hero.id}`}
              className="inline-block border border-ink/60 text-ink text-xs tracking-widest uppercase px-7 py-3 hover:bg-ink hover:text-base transition-colors w-fit"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* More masonry */}
      <section className="max-w-7xl mx-auto px-8 pb-10">
        <div className="masonry">
          {works.slice(5).map((work, i) => (
            <div key={work.id} className="masonry-item group">
              <Link href={`/work/${work.id}`}>
                <div
                  className={`w-full mb-3 ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                  style={{ backgroundColor: work.color }}
                />
                <p className="text-xs text-dim uppercase tracking-widest mb-1">{work.date}</p>
                <h3 className="font-display text-2xl font-light leading-snug mb-2 group-hover:text-muted transition-colors">
                  {work.title}
                </h3>
                <span className="text-xs text-muted underline underline-offset-4 group-hover:text-ink transition-colors">
                  Read More
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Hero 2 — 16:9 */}
      <section className="max-w-7xl mx-auto px-8 pb-10">
        <div className="relative w-full aspect-video overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ backgroundColor: hero2.color, filter: 'brightness(0.45)' }}
          />
          <div className="absolute inset-0 flex flex-col justify-end px-10 pb-10">
            <p className="text-xs tracking-widest text-ink/50 mb-2 uppercase">Best of</p>
            <h2 className="font-display text-6xl font-light leading-none mb-4">
              {hero2.title}
            </h2>
            <p className="text-sm text-ink/60 mb-7 max-w-lg leading-relaxed">
              {hero2.description}
            </p>
            <Link
              href={`/work/${hero2.id}`}
              className="inline-block border border-ink/60 text-ink text-xs tracking-widest uppercase px-7 py-3 hover:bg-ink hover:text-base transition-colors w-fit"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-section border-t border-border px-8 py-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-10">
          <div>
            <h3 className="font-display text-3xl font-light mb-2">뉴스레터 구독.</h3>
            <p className="text-sm text-muted">새 작업과 블로그 포스트를 이메일로 받아보세요.</p>
          </div>
          <form className="flex gap-0 flex-shrink-0">
            <input
              type="email"
              placeholder="이메일 주소"
              className="bg-transparent border border-muted px-5 py-3 text-sm text-ink placeholder-dim outline-none focus:border-ink transition-colors w-64"
            />
            <button
              type="submit"
              className="border border-l-0 border-muted px-6 py-3 text-xs tracking-widest uppercase text-ink hover:bg-ink hover:text-base hover:border-ink transition-colors"
            >
              구독
            </button>
          </form>
        </div>
      </section>

    </div>
  )
}
