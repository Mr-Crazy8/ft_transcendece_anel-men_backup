import DiscussionHeader from './DiscussionHeader'
import CommentComposer from './CommentComposer'
import CommentList from './CommentList'

type DiscussionSectionProps = {
    comments: any[]
    postAuthorId?: number
}


export default function DiscussionSection({ comments, postAuthorId} : DiscussionSectionProps) {
    return (
        <section className="space-y-6">
            <DiscussionHeader count={comments.length} />
            <CommentComposer postAuthorId={postAuthorId} />
            <CommentList comments={comments} postAuthorId={postAuthorId} />
        </section>
    )
}

