import Link from 'next/link'
import { works, posts } from '@/lib/data'

export default function Home() {
  const featured = posts.slice(0, 4)
  const hero = posts[0]
  const masonryPosts = posts.slice(1)
  const featuredWorks = works.slice(0, 3)

  return (
    <div className="bg-base text-ink">

      {/* Featured Posts — 4 col grid */}
      <section className="max-w-7xl mx-auto px-8 pt-12 pb-10">
        <p className="text-xs tracking-widest text-muted mb-7 uppercase">Featured Posts</p>
        <div className="grid grid-cols-4 gap-5">
          {featured.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="group block">
              <div
                className="w-full aspect-[4/3] mb-3"
                style={{ backgroundColor: post.color }}
              />
              <h3 className="font-display text-base font-light leading-snug mb-1 group-hover:text-muted transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed line-clamp-2 mb-2">{post.excerpt}</p>
              <p className="text-xs text-dim">{post.date}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hero — full width featured */}
      <section className="relative h-[75vh] overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full"
          style={{ backgroundColor: hero.color, filter: 'brightness(0.55)' }}
        />
        <div className="absolute inset-0 flex flex-col justify-end px-14 pb-14">
          <p className="text-xs tracking-widest text-ink/60 mb-3 uppercase">{hero.category}</p>
          <h2 className="font-display text-6xl font-light leading-tight mb-4 max-w-2xl">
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
      </section>

      {/* Magazine masonry grid — blog posts */}
      <section className="max-w-7xl mx-auto px-8 py-14">
        <div className="masonry">
          {[...masonryPosts, ...works.slice(0, 4)].map((item, i) => {
            const isPost = 'excerpt' in item
            const href = isPost ? `/blog/${item.id}` : `/work/${item.id}`
            const title = isPost ? item.title : item.title
            const sub = isPost ? item.excerpt : item.category
            const date = isPost ? item.date : item.date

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

      {/* Hero 2 — featured work */}
      <section className="relative h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundColor: featuredWorks[1].color, filter: 'brightness(0.5)' }}
        />
        <div className="absolute inset-0 flex flex-col justify-end px-14 pb-14">
          <p className="text-xs tracking-widest text-ink/50 mb-2 uppercase">Best of</p>
          <h2 className="font-display text-7xl font-light leading-none mb-4">
            {featuredWorks[1].title}
          </h2>
          <p className="text-sm text-ink/60 mb-7 max-w-lg leading-relaxed">
            {featuredWorks[1].description}
          </p>
          <Link
            href={`/work/${featuredWorks[1].id}`}
            className="inline-block border border-ink/60 text-ink text-xs tracking-widest uppercase px-7 py-3 hover:bg-ink hover:text-base transition-colors w-fit"
          >
            Read More
          </Link>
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
