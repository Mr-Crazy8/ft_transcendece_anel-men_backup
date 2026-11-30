import { useState, type FormEvent } from 'react'
import { PostApiError , type Post , createPost } from '../../utils/posts'

const MIN = 10
const MAX = 5000

// type Props = { post: Post; currentUserId: number; onChanged: (post: Post) => void; onDeleted: (id: number) => void}

type Props = {onCreated: (post: Post) => void}
// function formatDate(iso: string)
// {
    // return new Date(iso).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'})
// }

// const owns = post.author.id === currentUserId
// const initials = post.author.username.substring(0,2).toUpperCase()
// const [editing, setEditing] = useState(false)
// const [draft, setDraft] = useState(post.content)
    // const [busy, setBusy] = useState<null | 'save' | 'delete'>(null)
// const invalid = trimmed.length < MIN || trimmed.length > MAX

// export default function PostCard({post, currentUserId, onChanged, onDeleted}: Props){
export default function PostComp({onCreated}: Props){
    const [content, setContent] = useState('')
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const trimmed = content.trim()
    const tooShort = trimmed.length < MIN
    const tooLong = trimmed.length > MAX
    
    // function startEdit()
    // {
        // setDraft(post.content)
        // setError(null)
        // setEditing(true)
    // }
    // async function save() {
        // if (busy || invalid)
            // return
        // setBusy('save')
        // setError(null)
        // try
        // {
            // const updated = await updatePost(post.id, trimmed)
            // onChanged(updated)
            // setEditing(false)
        // }
        // catch (err)
        // {
            // setError(err instanceof PostApiError ? err.message: 'Could not save your changes.')
        // }
        // finally
        // {
            // setBusy(null)
        // }
    // }

    // async function remove() {
        // if (busy)
            // return
        // if (!window.confirm('Are you sure , Delete this post'))
            // return
        // setBusy('delete')
        // setError(null)
        // try
        // {
            // await deletePost(post.id)
            // onDeleted(post.id)
        // }
        // catch (err)
        // {
            // setError(err instanceof PostApiError ? err.message: 'Could not delete the post-')
            // setBusy(null)

        // }
    // }

    async function submit(e: FormEvent) {
        e.preventDefault()
        if (busy || tooShort || tooLong)
            return
        setBusy(true)
        setError(null)
        try
        {
            const post = await createPost(trimmed)
            setContent('')
            onCreated(post)
        }
        catch (err)
        {
            setError(err instanceof PostApiError ? err.message: 'COuld not publish this postz')
        }
        finally
        {setBusy(false)}
        
    }
    return (
        <form onSubmit={submit} className="bg-[#13141B] border border-[#202330] rounded-xl p-6 space-y-3">
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} placeholder="What do you want to say"
            className="w-full resize-y bg-[#0F1117] text-[13.5px] leading-relaxed text-gray-200 placeholder-gray-500 border border-[#232733] rounded-md px-3 py-3 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" />
            <div className=" flex items-center justify-between gap-4">
                <span
                  className={`text-[11px] ${
                    tooLong ? 'text-[#ea5a65]' : 'text-gray-500'
                  }`}
                >
                  {trimmed.length}/{MAX}
                  {tooShort && trimmed.length > 0 ? ` · at least ${MIN} characters` : ''}
                </span>
                <button type="submit" disabled={busy || tooLong || tooShort} className="px-5 py-2 rounded-md bg-[#6663FD] hover:bg-[#5854f0] text-white text-[13px] font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                  {busy ? 'Publishing…' : 'Publish'}
                </button>
            </div>
            {error && <p className="text-[12px] text-[#ea5a65]">{error}</p>}
        </form>
    )
}