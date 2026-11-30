import Avatar from "../ui/Avatar"


type ConversationItemProps = {
    name: string
    lastMessage: string | null
    unreadCount: number
    updatedAt: string
    isSelected: boolean
    onSelect: () => void
}

export default function ConversationItem({ name, lastMessage, unreadCount, updatedAt, isSelected, onSelect} : ConversationItemProps) 
{

    return (
        <button
         type="button"
         onClick={onSelect}
         aria-current={isSelected ? 'true' : undefined}
         className={`
            w-full text-left flex items-center gap-3 p-3 rounded-lg cursor-pointer
            ${isSelected ? "bg-[#1e2029] border border-[#3F404E]" : "border border-transparent hover:bg-[#1a1b23]"}
            transition-colors`} 
        >
        <Avatar name={name} size="w-10 h-10" />
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center gap-2 mb-0.5">
            <span className="text-sm font-medium text-[#F4F4F7] truncate">
            {name}
            </span>
            <span className={`shrink-0 text-xs ${isSelected ? "text-[#9E9EA7]" : "text-[#5D5E6B]"}`}>
            {updatedAt}
            </span>
            </div>
            <p className={`text-xs truncate ${isSelected ? "text-[#9E9EA7]" : "text-[#5D5E6B]"}`}>
                {lastMessage ?? "No messages yet"}
            </p> 
        </div>

        {unreadCount > 0 && (
            <div className="shrink-0 min-w-5 h-5 px-1 rounded-full bg-[#6C63FF] text-white text-[10px] font-semibold flex items-center justify-center">
                {unreadCount}
            </div>
        )}
        </button>
    )

}
