

type NavigationTab = 'feed' | 'explore' | 'connections' | 'messages' | 'notifications' | 'settings' 


type SidebarProps = {
    activeTab: NavigationTab
    onTabChange: (tab: NavigationTab) => void
}

function SidebarButton({icon, label, onClick, isActive,} : {icon: React.ReactNode, label:string, onClick: () => void , isActive: boolean})
{
    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                isActive ? 'bg-[#1e2029] text-[#F4F4F7] border border-[#3F404E]': 'text-[#9E9EA7] hover:bg-[#1a1b23] hover:text-[#F4F4F7]'
            }`}
        >   
        {icon}
        <span className="hidden md:block">{label}</span>
        </button>
    )
}



export default function Sidebar({ activeTab, onTabChange } : SidebarProps)
{
    return (
        <aside className="w-full md:w-64 flex flex-row md:flex-col bg-[#14151C] border-b md:border-b-0 md:border-r border-[#2a2b35] shrink-0">
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">


            <SidebarButton 
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-house preview-icon"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                }
                label="Feed"
                onClick={() => onTabChange('feed')}
                isActive={activeTab === 'feed'}
            />

            <SidebarButton 
                icon={
                   <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
                            <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" stroke-linecap="round" stroke-linejoin="round"></path>
                            <path d="M15.5 8.5l-2.5 5.5-5.5 2.5 2.5-5.5 5.5-2.5z" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
                }
                label="Explore"
                onClick={() => onTabChange('explore')}
                isActive={activeTab === 'explore'}
            />

            <SidebarButton 
                icon={
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-user-group preview-icon"><path d="M17 21v-1a2 2 0 00-2-2H9a2 2 0 00-2 2v1"/><path d="M19 10h1a2 2 0 012 2v1"/><path d="M5 10H4a2 2 0 00-2 2v1"/><circle cx="12" cy="11" r="3"/><circle cx="18" cy="4" r="2"/><circle cx="6" cy="4" r="2"/></svg>
                }
                label="Connections"
                onClick={() => onTabChange('connections')}
                isActive={activeTab === 'connections'}
            />

            <SidebarButton 
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-message-square-text preview-icon"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg>
                }
                label="Messages"
                onClick={() => onTabChange('messages')}
                isActive={activeTab === 'messages'}
            />

            <SidebarButton
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-bell preview-icon"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>
                }
                label="Notifications"
                onClick={() => onTabChange('notifications')}
                isActive={activeTab === 'notifications'}
            />


            <SidebarButton 
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-settings preview-icon"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></svg>
                }
                label="Settings"
                onClick={() => onTabChange('settings')}
                isActive={activeTab  === 'settings'}
            />
            </nav>


        </aside>
    )
}