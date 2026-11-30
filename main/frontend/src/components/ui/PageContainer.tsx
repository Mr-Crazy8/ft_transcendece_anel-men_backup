import type { ReactNode } from 'react'

type PageContainerProps = {
    children: ReactNode
    width?: 'md' | 'lg' | 'xl'
}


export default function PageContainer({
    children,
    width = 'lg',
}: PageContainerProps) {

    return (
        <div className={`w-full ${width === 'md' ? 'max-w-2xl' : width === 'xl' ? 'max-w-6xl' : 'max-w-4xl'} mx-auto px-4 sm:px-6 py-8 sm:py-10`}>
            {children}
        </div>
    )
}