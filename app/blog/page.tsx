import Link from 'next/link'
import { posts } from '@/lib/data'

export const metadata = {
  title: 'Blog — Daebong Kim',
}

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-baseline justify-between mb-10">
        <span className="text-xs tracking-widest text-gray-400">BLOG</span>
        <span className="text-xs text-gray-300">{posts.length} posts</span>
      </div>

      <div className="divide-y divide-gray-100">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`} className="group flex gap-6 py-7">
            <div
              className="w-40 aspect-video flex-shrink-0 rounded"
              style={{ backgroundColor: post.color }}
            />
            <div className="flex-1">
              <p className="text-xs tracking-widest text-gray-400 mb-1.5">{post.category}</p>
              <h2 className="text-base font-medium mb-1 group-hover:underline underline-offset-2 decoration-1">
                {post.title}
              </h2>
              <p className="text-xs text-gray-400 mb-1 italic">{post.titleEn}</p>
              <p className="text-sm text-gray-500 leading-relaxed mt-2">{post.excerpt}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-300">
                <span>{post.date}</span>
                <span>댓글 {post.comments}</span>
                <span>좋아요 {post.likes}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
