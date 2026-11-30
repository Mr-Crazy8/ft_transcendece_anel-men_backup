import { useState } from 'react'
import IconButton from '../ui/IconButton'


type PostActionsProps = {
    likes: number
    comments: number
}

export default function PostActions({ likes, comments}: PostActionsProps) {
    const [liked, setLiked] = useState(false)
    const [bookmarked, setBookmarked] = useState(false)

    return (
        <div className="flex items-center justify-between text-xs text-[#9E9EA7]">
            <div className="flex items-center gap-6">
                <button
                    type="button"
                    aria-label={liked ? 'Unlike': 'Like'}
                    aria-pressed={liked}
                    onClick={(event) => {
                        event.stopPropagation()
                        setLiked((value) => !value)
                    }}
                    className={`flex items-center gap-1.5 transition-colors cursor-pointer
                        ${liked ? 'text-[#EF4444]': 'hover:text-[#F4F4F7]'}`}
                    >
                    
                    <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill={liked ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        strokeWidth={1.8}
                    >
                    <path 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5
                        0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                    </svg>
                    <span>{likes + (liked ? 1 : 0)}</span>
                </button>
                
                <button 
                    type="button"
                    aria-label="View comments"
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center gap-1.5 hover:text-[#F4F4F7] transition-colors cursor-pointer"
                    >
                        <svg
                           className="w-4 h-4"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="currentColor"
                           strokeWidth={1.8} 
                        >
                            <path 
                               strokeLinecap="round"
                               strokeLinejoin="round"
                               d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                        </svg>
                        <span>{comments}</span>
                </button>
            </div>
            <IconButton
                label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
                onClick={() => setBookmarked((value) => !value)}
            >
                <svg 
                    className={`w-4 h-4 ${bookmarked ? 'text-[#6C63FF]' : ''}`}
                    viewBox="0 0 24 24"
                    fill={bookmarked ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth={1.8}
                    >
                        <path 
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                            />
                </svg>
            </IconButton>
        </div>
    )
}