import { postApi } from "../api/postApi";
import { navigate } from "../router";
import { useState } from "react";
import Button from "../components/ui/Button";

type BlockType = 'paragraph' | 'heading' | 'quote'


interface PostBlock {
    type: BlockType
    text: string
}

export default function CreatePostPage() {
    const [title, setTitle] = useState('')
    const [topic, setTopic] = useState('Distributed Systems')
    const [blocks, setBlocks] = useState<PostBlock[]>([
        { type: 'paragraph', text: ''}
    ])

    const [preview, setPreview] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)


    const topics = [
        'Distributed Systems',
        'Software Engineering',
        'AI & ML',
        'Backend',
        'Frontend',
        'DevOps',
        'Security',
    ]

    const addBlock = (type: BlockType, afterIndex: number) => {
        const newBlocks = [...blocks]
        newBlocks.splice(afterIndex + 1, 0, { type, text: ''})
        setBlocks(newBlocks)
    }

    const removeBlock = (index: number) => {
        if (blocks.length <= 1) return
        const newBlocks = blocks.filter((_, i) => i !== index)
        setBlocks(newBlocks)
    }


    const updateBlock = (index: number, text: string) => {
        const newBlocks = [...blocks]
        newBlocks[index] = { ...newBlocks[index], text}
        setBlocks(newBlocks)
    }


    const buildContent = () => {
        const body = blocks.map((block) => {
            const text = block.text.trim()
            if (!text) return ""
            if (block.type === 'heading') return `## ${text}`
            if (block.type === 'quote') return `> ${text}`
            return text
        }).filter(Boolean).join("\n\n")

        return [title.trim(), body].filter(Boolean).join("\n\n")
    }


    const submitPost = async () => {
        if (!title.trim()) {
            setError("Title is required.")
            return
        }

        const content = buildContent()

        if (content.length < 10) {
            setError("Write at least 10 characters.")
            return
        }

        setSubmitting(true)
        setError(null)

        try {
            const created = await postApi.create(content)
            navigate(`/post/${created.id}`)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to publish post")
        } finally {
            setSubmitting(false)
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        void submitPost()
    }



    return (
        <section className="mx-auto max-w-4xl py-8">
            {error && (
                <p className="mb-4 text-sm text-[#EF4444]">{error}</p>
            )}
            {!preview ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-[#F4F4F7] mb-2">
                            Title
                        </label>
                        <input 
                            id="title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-3 bg-[#1A1B22] border border-[#2A2B35] rounded-lg text-[#F4F4F7] placeholder:text-[#6D7689] focus:border-[#6C63FF] focus:outline-none transition-colors"
                            placeholder="Enter your post title"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="topic" className="block text-sm font-medium text-[#F4F4F7] mb-2">
                            Topic
                        </label>
                        <select
                            id="topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="w-full px-4 py-3 bg-[#1A1B22] border border-[#2A2B35] rounded-lg text-[#F4F4F7] focus:border-[#6C63FF] focus:outline-none transition-colors"
                        >
                            {topics.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-[#F4F4F7]">Content</h3>
                            <div className="flex gap-2">
                                <Button type="button" variant="ghost" size="sm" onClick={() => addBlock('paragraph', blocks.length - 1)}>+ Paragraph</Button>
                                <Button type="button" variant="ghost" size="sm" onClick={() => addBlock('heading', blocks.length - 1)}>+ Heading</Button>
                                <Button type="button" variant="ghost" size="sm" onClick={() => addBlock('quote', blocks.length - 1)}>+ Quote</Button>
                            </div>
                        </div>
                        {blocks.map((block, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <div className="flex flex-col gap-1 pt-2">
                                    <Button 
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => addBlock(block.type, index)}
                                    >
                                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Button>
                                    {blocks.length > 1 && (
                                        <Button 
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeBlock(index)}
                                        >
                                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012-2h4a2 2 0 012 2v2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>  
                                        </Button>
                                    )}
                                </div>
                                <div className="flex-1">
                                    {block.type === 'paragraph' && (
                                        <textarea 
                                            value={block.text}
                                            onChange={(e) => updateBlock(index, e.target.value)}
                                            className="w-full min-h-[100px] resize-none bg-[#1A1B22] border border-[#2A2B35] rounded-lg px-4 py-3 text-[#F4F4F7] placeholder:text-[#6D7689] focus:border-[#6C63FF] focus:outline-none transition-colors font-normal leading-relaxed"
                                            placeholder="Write your paragraph"
                                            rows={4}
                                        />
                                    )}
                                    {block.type === 'heading' && (
                                        <input 
                                            type="text"
                                            value={block.text}
                                            onChange={(e) => updateBlock(index, e.target.value)}
                                            className="w-full px-4 py-3 bg-[#1A1B22] border border-[#2A2B35] rounded-lg text-[#F4F4F7] placeholder:text-[#6D7689] focus:border-[#6C63FF] focus:outline-none transition-colors font-[Newsreader, Georgia, serif] text-xl" 
                                            placeholder="Heading"
                                        />
                                    )}
                                    {block.type === 'quote' && (
                                        <textarea 
                                            value={block.text}
                                            onChange={(e) => updateBlock(index, e.target.value)}
                                            className="w-full min-h-[80px] resize-none bg-[#1A1B22] border-l-4 border-[#6C63FF] border-r border-b border-[#2A2B35] rounded-r-lg px-4 py-3 text-[#C4C9D5] placeholder:text-[#6D7689] focus:border-[#6C63FF] focus:outline-none transition-colors italic"
                                            placeholder="Quote text..."
                                            rows={3}
                                        />
                                    )}

                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-[#2A2B35]">
                        <Button type="button" variant="ghost" onClick={() => setPreview(true)}>
                            Preview
                        </Button>
                        <Button type="submit" disabled={submitting}>{submitting ? "Publishing..." : "Publish"}</Button>
                    </div>
                </form>
            ) : (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium text-[#F4F4F7]">Preview</h3>
                        <Button type="button" variant="ghost" onClick={() => setPreview(false)}>
                            Back to Editor
                        </Button>
                    </div>
                    <article className="prose prose-invert max-w-none">
                        <h1 className="font-[Newsreader, Georgia, serif] text-3xl font-normal tracking-tight text-[#F4F4F7] mb-4">
                            {title}
                        </h1>
                        <div className="text-sm text-[#9E9EA7] mb-6">
                            {topic} . 0 min read
                        </div>
                        <div className="space-y-6 text-[#C4C9D5] text-[17px] leading-[1.8] font-normal">
                            {blocks.map((block, index) => (
                                <div key={index}>
                                    {block.type === 'paragraph' && (
                                        <p className="text-[18px] text-[#E2E5EA] leading-relaxed font-normal">{block.text}</p>
                                    )}
                                    {block.type === 'heading' && (
                                        <h2 className="font-[Newsreader, Georgia, serif] pt-4 text-[26px] font-normal tracking-tight text-white">{block.text}</h2>
                                    )}
                                    {block.type === 'quote' && (
                                        <blockquote className="mt-4 border-l-2 border-[#2A2B35] pl-6 italic font-normal text-[#9E9EA7] leading-relaxed">
                                        {block.text}
                                        </blockquote>
                                    )}
                                
                                </div>
                            ))}
                        </div>
                    </article>
                    <div className="flex justify-end pt-4 border-t border-[#2A2B35]">
                        <Button type="button" onClick={() => { void submitPost()}} disabled={submitting}>{submitting ? "Publishing..." : "Publish"}</Button>
                    </div>
                </div>

            )}
        </section>
    )

}