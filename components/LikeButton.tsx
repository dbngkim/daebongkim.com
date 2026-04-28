'use client'

import { useState } from 'react'

export default function LikeButton({
  workId,
  initialCount,
}: {
  workId: string
  initialCount: number
}) {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(initialCount)

  const toggle = () => {
    setLiked((prev) => !prev)
    setCount((prev) => (liked ? prev - 1 : prev + 1))
  }

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-black transition-colors heart-btn"
      aria-label={liked ? 'Unlike' : 'Like'}
    >
      <span className={`text-base ${liked ? 'text-red-400' : ''}`}>
        {liked ? '♥' : '♡'}
      </span>
      <span>{count}</span>
    </button>
  )
}
