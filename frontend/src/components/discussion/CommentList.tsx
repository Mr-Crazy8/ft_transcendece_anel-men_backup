import CommentItem from './CommentItem'

type CommentListProps = {
    comments: any[]
    postAuthorId?: number
}


export default function CommentList({ comments, postAuthorId }: CommentListProps) {
    return (
        <div className="space-y-4">
            {comments.map((comment) => (
                <CommentItem key={comment.id} comment={comment} postAuthorId={postAuthorId} />
            ))}
        </div>
    )
}