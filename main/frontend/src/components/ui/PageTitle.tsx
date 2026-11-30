import type { ReactNode } from 'react'

type PageTitleProps = {
    children: ReactNode
    size?: 'lg' | 'xl'
}


export default function PageTitle({
    children,
    size = 'lg',
}: PageTitleProps) {
    return (
        <h1 className={`font-['Newsreader', Georgia, serif] font-normal text-[#F4F4F7] tracking-tight text-balance
            ${size === 'xl' ? 'text-[36px] sm:text-[48px] leading-[1.1]' : 'text-[28px] sm:text-[36px] leading-[1.2]'}`}>
            {children}
        </h1>
    )
}