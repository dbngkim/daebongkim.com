'use client'

import { useState } from 'react'

type Comment = {
  id: number
  name: string
  text: string
  date: string
}

const initialComments: Record<string, Comment[]> = {
  'jeju-dawn': [
    { id: 1, name: '정현', text: '사진이 정말 아름다워요. 저도 언젠가 성산일출봉에 가고 싶어요!', date: '2026.04.21' },
    { id: 2, name: 'Minseo', text: '빛이 황홀하네요. 어떤 렌즈를 쓰셨나요?', date: '2026.04.22' },
  ],
}

export default function Comments({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>(initialComments[postId] ?? [])
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: name.trim(),
        text: text.trim(),
        date: new Date().toLocaleDateString('ko-KR').replace(/\. /g, '.').replace('.', ''),
      },
    ])
    setName('')
    setText('')
  }

  return (
    <div>
      <p className="text-xs tracking-widest text-gray-400 mb-5">
        COMMENTS ({comments.length})
      </p>

      {comments.length > 0 && (
        <div className="space-y-5 mb-8">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500 flex-shrink-0 font-medium">
                {c.name[0]}
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-0.5">
                  <span className="text-xs font-medium text-black">{c.name}</span>
                  <span className="text-xs text-gray-300">{c.date}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={submit} className="space-y-3">
        <input
          type="text"
          placeholder="이름 / Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-black transition-colors placeholder-gray-300"
        />
        <textarea
          placeholder="댓글을 남겨주세요 / Leave a comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-black transition-colors placeholder-gray-300 resize-none"
        />
        <button
          type="submit"
          className="text-xs tracking-widest border border-black px-5 py-2 hover:bg-black hover:text-white transition-colors"
        >
          POST
        </button>
      </form>
    </div>
  )
}
