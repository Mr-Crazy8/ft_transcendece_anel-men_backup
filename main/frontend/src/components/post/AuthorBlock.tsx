import Avatar from '../ui/Avatar'


type AuthorBlockProps = {
    avatarInitials: string
    name: string
    role: string
    verified?: boolean
    onFollow?: () => void
}


export default function AuthorBlock({
    avatarInitials,
    name,
    role,
    verified = false,
    onFollow,
}: AuthorBlockProps) {
    return (
        <div className="flex items-center  justify-between gap-4  border-b border-[#2A2B35] pb-6 pt-2">
            <div className="flex items-center gap-3.5">
                <Avatar name={avatarInitials} size="w-10 h-10" />
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#F4F4F7]">{name}</span>
                        <span aria-hidden="true" className="text-xs text-[#5D5E6B]">.</span>
                        <span className="text-xs text-[#9E9EA7]">{role}</span>
                    </div>
                    {verified && (
                        <p className="text-[11.5px] text-[#5D5DE6B]">Verified via AI</p>
                    )}
                </div>
            </div>
            {onFollow && (
                <button 
                    type="button"
                    onClick={onFollow}
                    className="rounded-full border border-[#2A2B35] bg-[#14151C] px-4 py-1.5 font-medium text-[#F4F4F7] transition-colors hover:border-[#6C63FF] hover:text-white"
                    >
                    Follow 
                </button>
            )}
        </div>
    )
}