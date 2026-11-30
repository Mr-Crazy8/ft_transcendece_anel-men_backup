type CommentActionsProps = {
    comment: any
}


export default function CommentActions({ comment }: CommentActionsProps) {
    return (
        <div className="flex items-center gap-6">
            <button type="button" className="flex items-center gap-1 text-[11px] font-medium text-[#6D7689] hover:text-[#F4F4F7] transition-colors">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 13l4 4L19 3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{comment.likes}</span>
            </button>
            <button type="button" className="text-[11px] font-medium text-[#6D7689] hover:text-[#F4F4F7] transition-colors">
                Reply
            </button>
        </div>
    )
}