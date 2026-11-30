import type { Post } from '../../types/posts'
import CategoryLabel from '../ui/CategoryLabel'
import MetaRow from '../ui/MetaRow'
import PostActions from './PostActions'


type PostCardProps = {
    post: Post
    variant: 'feed' | 'explore'
    onClick?: () => void
}


export default function PostCard({ post, variant, onClick }: PostCardProps) {
    if (variant === 'explore') {
        return (
            <article
                onClick={onClick}
                className={`group border-b border-[#2A2B35] pb-8 transition-colors ${
                    onClick ? 'cursor-pointer' : ''}`} >
                <div className="mb-2.5 flex flex-wrap items-center gap-3">
                    <CategoryLabel>{post.topic}</CategoryLabel>
                    <span arie-hidden="true" className="text-xs text-[#5D5E6B]">.</span>
                    <span className="text-xs  font-medium text-[#9E9EA7]">{post.author.name}</span>
                    <span aria-hidden="true" className="text-xs text-[#5D5E6B]">.</span>
                    <span className="text-xs text-[#5D5E6B]">{post.readMinutes} min read</span>
                </div>
                <h3 className="mb-2.5 font-[Newsreader, Georgia, serif] text-2xl md:text-3xl font-normal leading-snug tracking-tight text-[#F4F4F7] transition.colors group-hover:text-[#9B8BFF]">
                    {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9E9EA7]">{post.excerpt}</p> 
            </article>
        )
    }

    return (
        <article
            onClick={onClick}
            className={`group border-b border-[#2A2B35] pb-8 ${onClick ? 'cursor-pointer': ''}`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#F4F4F7]">
                {post.author.name}
                </span>

                <span aria-hidden="true" className="text-xs text-[#5D5E6B]">.</span>
                <MetaRow items={[post.topic, `${post.readMinutes} min read`]} />
                </div>
                <span aria-hidden="true" className="text-xs text-[#5D5E6B]">
                {post.createdAtLabel}
                </span>
            </div>

            <h2 className="mb-2 font-[Newsreader , Georgia, serif] text-2xl sm:text-3xl font-normal leading-snug tracking-tight text-[#F4F4F7]">
            {post.title}
            </h2>
            <p className="mb-4 max-w-2xl text-sm leading-relaxed text-[#9E9EA7]">
                {post.excerpt}
            </p>
            <div onClick={(event) => event.stopPropagation()}>
                <PostActions likes={post.likes} comments={post.comments}/>
            </div>
        </article>
    )
}

