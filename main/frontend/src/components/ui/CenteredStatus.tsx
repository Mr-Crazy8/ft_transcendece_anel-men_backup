import type { ReactNode } from 'react'

type CenteredStatusProps = {
    eyebrow?: string
    title: string
    description?: string
    children?: ReactNode
}


export default function CenteredStatus({
    eyebrow = 'STEP 2 OF 3 . UNDER EVALUATION',
    title = 'Pending',
    description = 'Your application is under review. We will notify you as soon as possible.',
    children,
}: CenteredStatusProps) {
    const isPending = eyebrow === 'STEP 2 OF 3 . UNDER EVALUATION'
    return (
    <div className="flex flex-col items-center justify-center h-screen p-6 text-[#F4F4F7]">
        <div className="flex items-center justify-center h-screen p-6 text-[#F4F4F7]">
            <div className="text-center max-w-md">
                <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#EAB308] animate-pulse">
                        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 01180z"/>
                        </svg>
                    </div>
                    {isPending && (
                        <p className="ml-2 text-[12px] text-[#9E9EA7] font-medium">{eyebrow}</p>
                    )}
                </div>
                <h1 className="text-2xl md:text-3xl font-normal font-serif text-[36px] sm:text-[42px] leading-[1.1]">
                    {title}
                </h1>
                <p className="mt-4 text-lg md:text-xl text-[#c4c9d5] leading-relaxed">
                {description}
                </p>
                {children}
            </div>
        </div>            
    </div>
    )
}