import { useEffect, useState } from "react";
import ArticleHeader from "../components/post/ArticleHeader";
import ArticleBody from "../components/post/ArticleBody";
import AuthorBlock from "../components/post/AuthorBlock";
import PostActions from "../components/post/PostActions";
import DiscussionSection from "../components/discussion/DiscussionSection";
import { apiCommentToComment, apiPostToPost,postApi } from "../api/postApi";
import type { Comment, Post } from "../types/posts";




type PostDetailProps = {
    postId?: number
    post?: Post
    comments?: Comment[]
}



const mockPost: Post = {
    id: 1,
    title: "The hardest part of distributed systems isn't the distribution.",
    excerpt: "Distributed systems are hard because the network is not reliable.",
    topic: "Distributed Systems",
    createdAtLabel: "2h ago",
    readMinutes: 8,
    likes: 42,
    comments: 5,
    body: [
        { type: "paragraph", text: "Distributed systems are hard because the network is not reliable." },
        { type: "heading", text: "Why it matters" },
    ],
    author: {
        id: 1,
        name: "Anas",
        initials: "AN",
        role: "Engineering",
        verified: true,
    },
}

export default function PostDetail({ postId, post, comments }: PostDetailProps) {
    const [loadedPost, setLoadedPost] = useState<Post | null>(null)
    const [loadedComments, setLoadedComments] = useState<Comment[]>([])
    const [loading, setLoading] = useState(postId !== undefined)
    const [error, setError] = useState<string | null>(null)


    useEffect(() => {
        if (postId === undefined) return

        let cancelled = false
        setLoading(true)
        setError(null)

        Promise.all([postApi.get(postId), postApi.comments(postId)]).then(([apiPost, apiComments]) => {
            if (cancelled) return
            setLoadedPost(apiPostToPost(apiPost))
            setLoadedComments(apiComments.map(apiCommentToComment))
        }).catch((err) => {
            if (!cancelled) {
                setError(err instanceof Error ? err.message : "Failed to load post")
            }
        })
        .finally(() => {
            if (!cancelled) setLoading(false)
        })

        return () => {
            cancelled = true
        }
    }, [postId])

    const p = post ?? loadedPost ?? (postId === undefined ? mockPost : null)
    const c = comments ?? loadedComments

    if (loading) {
        return (
            <section className="mx-auto max-w-3xl py-8">
                <p className="text-sm text-[#9E9EA7]">Loading post...</p>
            </section>
        )
    }

    if (error) {
        return (
            <section className="mx-auto max-w-3xl py-8">
                <p className="text-sm text-[#EF4444]">{error}</p>
            </section>
        )
    }

    if (!p) {
        return (
            <section className="mx-auto max-w-3xl py-8">
                <p className="text-sm text-[#9E9EA7]">Post not found.</p>
            </section>
        )
    }


    return (
        <section className="mx-auto max-w-3xl py-8">
            <ArticleHeader
                topic={p.topic}
                createdAtLabel={p.createdAtLabel}
                readMinutes={p.readMinutes}
            />
            <h1 className="my-4 font-[Newsreader, Georgia, serif] text-3xl sm:text-4xl font-normal leading-tight tracking-tight text-[#F4F4F7]">{p.title}</h1>
            <ArticleBody body={p.body} />
            <AuthorBlock 
                avatarInitials={p.author.initials}
                name={p.author.name}
                role={p.author.role}
                verified={p.author.verified}
                onFollow={() => {}}
            />
            <PostActions likes={p.likes} comments={p.comments} />
            <DiscussionSection comments={c} postAuthorId={p.author.id} />
        </section>
    )
}