type StatusPillProps = {
    label: string
    dot?: 'amber' | 'emerald' | 'primary'
    pulse?: boolean
}


export default function StatusPill({
    label,
    dot,
    pulse = false,
}: StatusPillProps) {
    return (
        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#14151C] border border-[#2A2B35] text-[11px] font-medium text-[#9E9EA7]">
            {dot && (
                <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full ${
                    dot === 'amber' ? 'bg-[#EAB308]' : dot === 'emerald' ? 'bg-[#38E8A0]' : 'bg-[#6C63FF]'
                } ${pulse ? 'animate-pulse' : ''}`}/>
            )}
            <span>{label}</span>
        </span>
    )
}