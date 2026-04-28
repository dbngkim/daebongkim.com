import Link from 'next/link'
import { works, posts } from '@/lib/data'

export default function Home() {
  const featured = works.slice(0, 6)
  const recentPosts = posts.slice(0, 2)

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* Hero */}
      <section className="mb-20">
        <h1 className="text-4xl font-medium tracking-tight mb-3">
          Daebong Kim
        </h1>
        <p className="text-gray-500 text-base max-w-md leading-relaxed mb-8">
          Editorial and commercial photographer based in Seoul.
          Documenting sport, culture, and the spaces in between.
        </p>
        <div className="flex gap-4">
          <Link
            href="/work"
            className="text-xs tracking-widest border border-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors"
          >
            VIEW WORK
          </Link>
          <Link
            href="/shop"
            className="text-xs tracking-widest text-gray-500 border border-gray-300 px-5 py-2.5 hover:border-black hover:text-black transition-colors"
          >
            PRINT SHOP
          </Link>
        </div>
      </section>

      {/* Featured Work */}
      <section className="mb-20">
        <div className="flex items-baseline justify-between mb-6">
          <span className="text-xs tracking-widest text-gray-400">SELECTED WORK</span>
          <Link href="/work" className="text-xs text-gray-400 hover:text-black transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-0.5">
          {featured.map((work) => (
            <Link key={work.id} href={`/work/${work.id}`} className="group block">
              <div
                className="aspect-[4/3] w-full"
                style={{ backgroundColor: work.color }}
              />
              <div className="pt-2 pb-4 px-0.5">
                <p className="text-xs tracking-widest text-gray-400 group-hover:text-black transition-colors">
                  {work.title.toUpperCase()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Blog */}
      <section>
        <div className="flex items-baseline justify-between mb-6">
          <span className="text-xs tracking-widest text-gray-400">RECENT POSTS</span>
          <Link href="/blog" className="text-xs text-gray-400 hover:text-black transition-colors">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {recentPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="group flex gap-5 py-5">
              <div
                className="w-32 aspect-video flex-shrink-0 rounded"
                style={{ backgroundColor: post.color }}
              />
              <div>
                <p className="text-xs tracking-widest text-gray-400 mb-1">{post.category}</p>
                <h3 className="text-sm font-medium text-black mb-1 group-hover:underline underline-offset-2">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">{post.excerpt}</p>
                <p className="text-xs text-gray-300 mt-2">{post.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  )
}
