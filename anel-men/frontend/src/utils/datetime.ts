export function parseServerDate(value: string): Date {
    const hasTimezone = /Z$|[+-]\d{2}:\d{2}$/.test(value)
    return new Date(hasTimezone ? value : `${value}Z`)
}


export function formatTime(value: string): string {
    return parseServerDate(value).toLocaleTimeString(undefined, { hour : '2-digit', minute: '2-digit'})
}


export function formatDate(value: string) : string {
    return parseServerDate(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})
}


export function timeAgo(value: string): string {
    const seconds = Math.floor((Date.now() - parseServerDate(value).getTime()) / 1000)

    if (seconds < 60) return 'just now'

    const minute = Math.floor(seconds / 60)
    if (minute < 60) return `${minute}m ago`


    const hours = Math.floor(minute / 60)
    if (hours < 24) return `${hours}h ago`

    const days = Math.floor(hours / 24)
    if (days < 7) return `${days}d ago`


    return formatDate(value)
}

