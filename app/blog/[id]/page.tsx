import { posts } from '@/lib/data'
import Link from 'next/link'
import LikeButton from '@/components/LikeButton'
import Comments from '@/components/Comments'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return posts.map((p) => ({ id: p.id }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === params.id)
  return { title: `${post?.title} — Daebong Kim` }
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === params.id)
  if (!post) notFound()

  const related = posts.filter((p) => p.id !== post.id).slice(0, 2)

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-[1fr_280px] gap-16">

        {/* Article */}
        <article>
          <div className="mb-6">
            <p className="text-xs tracking-widest text-gray-400 mb-3">{post.category}</p>
            <h1 className="text-2xl font-medium leading-snug mb-1">{post.title}</h1>
            <p className="text-sm text-gray-400 italic mb-4">{post.titleEn}</p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-300">{post.date}</span>
              <LikeButton workId={post.id} initialCount={post.likes} />
            </div>
          </div>

          <div
            className="w-full aspect-video rounded mb-8"
            style={{ backgroundColor: post.color }}
          />

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
            {post.content.split('\n\n').map((para, i) => (
              <p key={i} className="mb-5 text-sm leading-7">{para}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
            <Link href="/blog" className="text-xs text-gray-400 hover:text-black transition-colors tracking-widest">
              ← ALL POSTS
            </Link>
          </div>

          {/* Comments */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <Comments postId={post.id} />
          </div>
        </article>

        {/* Sidebar */}
        <aside>
          <div className="sticky top-6">
            <p className="text-xs tracking-widest text-gray-400 mb-4 pb-2 border-b border-gray-100">
              MORE POSTS
            </p>
            <div className="space-y-5">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.id}`} className="group flex gap-3">
                  <div
                    className="w-16 aspect-video flex-shrink-0 rounded"
                    style={{ backgroundColor: p.color }}
                  />
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">{p.category}</p>
                    <p className="text-xs font-medium group-hover:underline underline-offset-2 leading-snug">
                      {p.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>

      </div>
    </div>
  )
}
