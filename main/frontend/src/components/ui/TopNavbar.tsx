import Avatar from "./Avatar";


type TopNavbarProps = {
    onSearchChange: (query: string) => void
    searchQuery: string
}


export default function TopNavbar({ onSearchChange, searchQuery} : TopNavbarProps) {


    return (
        <header className="h-16 border-b border-[#2A2B35] bg-[#0F1015]/95 backdrop-blur-sm sticky top-0 z-50 px-6 flex items-center justify-between">
            <div className="flex items-center min-w-55">
                <a className="text-white text-base tracking-tight flex items-center space-x-1 hover:opacity-90 transtition" href="#">
                    <span className="font-bold tracking-tight">FD /</span>
                    <span className="font-normal text-gray-300">transcendence</span>
                </a>
            </div>
            <div className="flex-1 max-w-xl mx-6">
                <div className="relative">
                    <input
                    type="text"
                    placeholder="Search knowledge, people, topic..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full bg-[#15161c] border border-[#2A2B35] text-xs rounded-md py-2 px-3 text-gray-300 placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-0 transition"/>
                </div>
            </div>

            <div className="flex items-center space-x-5">
                <button aria-label="Notifications" className="text-gray-400 hover:text-gray-200 relative p-1 rounded-full transition">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m60H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
                        </path>
                    </svg>
                </button>
                <Avatar name="Anass Elmendili" size="w-8 h-8" />
            </div>
        </header>
    )
}