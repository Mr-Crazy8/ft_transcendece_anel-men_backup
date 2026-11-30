

type TabsProps = {
    tabs: string[]
    active: string
    onChange: (tab: string) => void
}


export default function Tabs({ tabs, active, onChange }: TabsProps) {
    return (
        <div role="tablist" className="flex items-center gap-6 border-b border-[#2A2B35]">
            {tabs.map((tab) => {
                const isActive = tab === active
                return (
                    <button 
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChange(tab)}
                        className={`relative -mb-px pb-3 pt-1 text-sm font-medium transition-colors cursor-pointer focus-visible:out-none  focus-visible:text-[#F4F4F7]
                            ${isActive ? 'text-[#F4F4F7]' : 'text-[#9E9EA7] hover:text-[#F4F4F7]'}`} >
                        {tab}
                        <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-px ${isActive ? 'bg-[#6C63FF]' : 'bg-transparent'}`}/>
                    </button>
                )
            })}
        </div>
    )
}