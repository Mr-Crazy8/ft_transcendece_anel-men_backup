import Avatar from "./Avatar";


type TopNavbarProps = {
    onSearchChange: (query: string) => void
    searchQuery: string
    userName?: string
    onNotificationsClick?: () => void
    onAvatarClick?: () => void
}


export default function TopNavbar({ onSearchChange, searchQuery, userName, onNotificationsClick, onAvatarClick }: TopNavbarProps) {

    return (
        <header className="h-14 sm:h-16 shrink-0 border-b border-[#2A2B35] bg-[#0F1015]/95 backdrop-blur-sm sticky top-0 z-50 px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-6">
            <a className="shrink-0 text-white text-base tracking-tight flex items-center gap-1 hover:opacity-90 transition-opacity lg:min-w-52" href="#/">
                <span className="font-bold tracking-tight">FD /</span>
                <span className="font-normal text-gray-300 hidden min-[400px]:inline">transcendence</span>
            </a>

            {/* Search is hidden on phones to keep the bar on one line. */}
            <div className="hidden sm:block flex-1 min-w-0 max-w-xl">
                <input
                    type="search"
                    aria-label="Search"
                    placeholder="Search knowledge, people, topic..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full bg-[#15161c] border border-[#2A2B35] text-xs rounded-md py-2 px-3 text-gray-300 placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-0 transition"
                />
            </div>

            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                <button
                    type="button"
                    aria-label="Notifications"
                    onClick={onNotificationsClick}
                    className="text-gray-400 hover:text-gray-200 relative p-1 rounded-full transition"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                    </svg>
                </button>
                <button type="button" aria-label="Your profile" onClick={onAvatarClick} className="rounded-full">
                    <Avatar name={userName ?? '?'} size="w-8 h-8" />
                </button>
            </div>
        </header>
    )
}
