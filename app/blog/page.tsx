import Link from 'next/link'
import { posts } from '@/lib/data'

export const metadata = { title: 'Blog — Daebong Kim' }

export default function BlogPage() {
  return (
    <div className="bg-base text-ink min-h-screen">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <p className="text-xs tracking-widest text-muted mb-10 uppercase">Blog</p>

        {/* Masonry grid */}
        <div className="masonry">
          {posts.map((post, i) => (
            <div key={post.id} className="masonry-item group">
              <Link href={`/blog/${post.id}`}>
                <div
                  className={`w-full mb-3 ${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                  style={{ backgroundColor: post.color }}
                />
                <p className="text-xs text-dim uppercase tracking-widest mb-1">{post.date}</p>
                <p className="text-xs text-muted tracking-widest mb-2">{post.category}</p>
                <h2 className="font-display text-2xl font-light leading-snug mb-1 group-hover:text-muted transition-colors">
                  {post.title}
                </h2>
                <p className="text-xs text-muted italic mb-2">{post.titleEn}</p>
                <p className="text-xs text-muted leading-relaxed mb-3">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-dim">
                  <span>♡ {post.likes}</span>
                  <span>댓글 {post.comments}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
