export default function SortMenu() {
    return (
        <div className="flex items-center gap-2">
            <span className="text-xs text-[#6D7689]">Sort by:</span>
            <button type="button" className="flex items-center gap-1 rounded border border-[#3A3B46] bg-[#202534] px-2 py-1 text-xs text-[#F4F4F7] hover:border-[#6C63FF] transition-colors">
                <span>Most insightfull</span>
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 11l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </div>
    )
}