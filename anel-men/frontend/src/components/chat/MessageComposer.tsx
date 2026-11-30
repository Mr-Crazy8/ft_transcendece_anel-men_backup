import { useState } from 'react'


type MessageComposerProps = {
    onSendMessage: (text: string) => void
}

export default function MessageComposer({onSendMessage } : MessageComposerProps) 
{
    const [text, setText] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!text.trim()) return
        onSendMessage(text)
        setText('')
    }


    return (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3 bg-[#14151C] border-t border-[#2A2B35]">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-[#1A1B22] border border-[#2A2B35] rounded-lg px-4 py-2.5 text-sm text-[#F4F4F7] placeholder-[#5D5E6B] focus:outline-none focus:border-[#6C63FF]"
            />

            <button
                type="submit"
                disabled={!text.trim()}
                className="px-4 py-2.5 bg-[#7F77FF] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
            Send 
            </button>
        </form>
    )
}