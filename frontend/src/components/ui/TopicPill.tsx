type TopicPillProps = {
    label: string
    count?: number
    active?: boolean
    onClick?: () => void
}




function formatCount(count: number): string {
    if (count < 1000) return String(count)
    const thousands = count / 1000
    return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}k`
}

export default function TopicPill({
    label,
    count,
    active = false,
    onClick,
}: TopicPillProps) {

    return (
    <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors
            ${active ? 'bg-[#1e2029] text-[#F4F4F7] border border-[#3F404E]' : 'bg-[#14151C] text-[#9E9EA7] border border-[#2A2B35] hover:text-[#F4F4F7] hover:border-[#3F404E]'}
            ${onClick ? 'cursor-pointer' : 'cursor-default'}
            `}
    >
    <span>{label}</span>
    {count !== undefined && count > 0 && (
        <span className={`text-[11px] ${active ? 'text-[#9E9EA7]' : 'text-[#5D5E6B]'}`}>
            {formatCount(count)}
        </span>
    )}
    </button>

    )
}