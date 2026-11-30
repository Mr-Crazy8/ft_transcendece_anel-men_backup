import CommentHeader from './CommentHeader'
import CommentActions from './CommentActions'
import CommentList from './CommentList'

type CommentItemProps = {
    comment: any
    postAuthorId?: number
}


export default function CommentItem({ comment, postAuthorId}: CommentItemProps) {
    return (
        <article className="space-y-3 pt-3 border-t border-[#2A2B35]">
            <CommentHeader comment={comment} postAuthorId={postAuthorId} />
            <p className="leading-relaxed text-[#C4C9D5] text-sm">{comment.body}</p>
            <CommentActions comment={comment} />
            {comment.replies && comment.replies.length > 0 && (
                <div className="ml-8 space-y-4">
                    <CommentList comments={comment.replies} postAuthorId={postAuthorId} />
                </div>
            )}
        </article>
    )
}