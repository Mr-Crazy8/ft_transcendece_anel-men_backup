


export interface Message {
    id: string
    conversationId: string
    senderId: string
    content: string
    createdAt: string
    readAt?: string
}

export interface Conversation {
    id: string
    participantName: string
    participantAvatar?: string
    lastMessage: string
    unreadCount: number
    updatedAt: string 
}

export const mockConversations: Conversation[] = [

    {
        id: 'conv-1',
        participantName: 'Sofia Martinez',
        lastMessage: 'We should definitely use WebSocket for real-time messaging!',
        unreadCount: 2,
        updatedAt: '10:46 AM',

    },
    {
        id: 'conv-2',
        participantName: 'Alex Rivera',
        lastMessage: 'Sounds good, let me know when you arrive',
        unreadCount: 0,
        updatedAt: 'Yesterday',
    },
]




export const mockMessages: Message[] = [
    {
        id: 'msg-1',
        conversationId: 'conv-1',
        senderId:   'user-2',
        content: 'Hey! Have you had a chance to review the architecture proposal?',
        createdAt: '10:40 AM',
    },
    {
        id: 'msg-2',
        conversationId: 'conv-1',
        senderId: 'current-user',
        content: 'Yes! The modular monolith structure looks very clean',
        createdAt: '10:42 AM',
        readAt: '10:43 AM',
    },
    {
        id: 'msg-3',
        conversationId: 'conv-1',
        senderId: 'user-2',
        content: 'we should definitely use WebSocket for real-time messaging!',
        createdAt: '10:46 AM',
    }
]