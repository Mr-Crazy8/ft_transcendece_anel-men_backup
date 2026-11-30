import type { ReactNode } from 'react'

// 'profile' has no nav button; it is reached from the avatar in the top bar.
export type NavigationTab = 'feed' | 'explore' | 'connections' | 'messages' | 'notifications' | 'settings' | 'profile'

type SidebarProps = {
    activeTab: NavigationTab
    onTabChange: (tab: NavigationTab) => void
}

const iconProps = {
    xmlns: 'http://www.w3.org/2000/svg',
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className: 'shrink-0',
}

const NAV_ITEMS: { tab: NavigationTab; label: string; icon: ReactNode }[] = [
    {
        tab: 'feed',
        label: 'Feed',
        icon: <svg {...iconProps}><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>,
    },
    {
        tab: 'explore',
        label: 'Explore',
        icon: <svg {...iconProps}><path d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path d="M15.5 8.5l-2.5 5.5-5.5 2.5 2.5-5.5 5.5-2.5z" /></svg>,
    },
    {
        tab: 'connections',
        label: 'Connections',
        icon: <svg {...iconProps}><path d="M17 21v-1a2 2 0 00-2-2H9a2 2 0 00-2 2v1" /><path d="M19 10h1a2 2 0 012 2v1" /><path d="M5 10H4a2 2 0 00-2 2v1" /><circle cx="12" cy="11" r="3" /><circle cx="18" cy="4" r="2" /><circle cx="6" cy="4" r="2" /></svg>,
    },
    {
        tab: 'messages',
        label: 'Messages',
        icon: <svg {...iconProps}><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" /><path d="M7 11h10" /><path d="M7 15h6" /><path d="M7 7h8" /></svg>,
    },
    {
        tab: 'notifications',
        label: 'Notifications',
        icon: <svg {...iconProps}><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg>,
    },
    {
        tab: 'settings',
        label: 'Settings',
        icon: <svg {...iconProps}><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" /></svg>,
    },
]

/**
 * Main navigation.
 *  - phone  (< md): fixed bottom tab bar, icons only
 *  - tablet (md):   narrow icon rail on the left
 *  - desktop (lg+): full sidebar with labels
 */
export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    return (
        <>
            <aside className="hidden md:flex md:w-16 lg:w-64 flex-col shrink-0 bg-[#14151C] border-r border-[#2a2b35]">
                <nav aria-label="Main" className="flex-1 p-2 lg:p-4 space-y-1 overflow-y-auto">
                    {NAV_ITEMS.map(({ tab, label, icon }) => {
                        const isActive = activeTab === tab
                        return (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => onTabChange(tab)}
                                aria-label={label}
                                aria-current={isActive ? 'page' : undefined}
                                title={label}
                                className={`w-full flex items-center justify-center lg:justify-start gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                                    isActive
                                        ? 'bg-[#1e2029] text-[#F4F4F7] border-[#3F404E]'
                                        : 'border-transparent text-[#9E9EA7] hover:bg-[#1a1b23] hover:text-[#F4F4F7]'
                                }`}
                            >
                                {icon}
                                <span className="hidden lg:inline">{label}</span>
                            </button>
                        )
                    })}
                </nav>
            </aside>

            <nav
                aria-label="Main"
                className="md:hidden fixed inset-x-0 bottom-0 z-40 flex bg-[#14151C]/95 backdrop-blur-sm border-t border-[#2a2b35] pb-[env(safe-area-inset-bottom)]"
            >
                {NAV_ITEMS.map(({ tab, label, icon }) => {
                    const isActive = activeTab === tab
                    return (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => onTabChange(tab)}
                            aria-label={label}
                            aria-current={isActive ? 'page' : undefined}
                            className={`flex-1 h-14 flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                                isActive ? 'text-[#F4F4F7]' : 'text-[#7D7E8B] hover:text-[#F4F4F7]'
                            }`}
                        >
                            {icon}
                            <span className="sr-only">{label}</span>
                            <span aria-hidden className={`h-1 w-1 rounded-full ${isActive ? 'bg-[#6C63FF]' : 'bg-transparent'}`} />
                        </button>
                    )
                })}
            </nav>
        </>
    )
}
