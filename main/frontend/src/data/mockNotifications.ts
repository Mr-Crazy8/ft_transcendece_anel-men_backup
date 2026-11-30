/**
 * Typed hardcoded mock notification data.
 * Mirrors the backend contract per TEACHER.md but uses UI-only types.
 * Do not invent backend types for mock-only strings like "mentioned you in a discussion".
 */

export type NotificationType = 
    | 'new_message'
    | 'friend_request'
    | 'friend_accepted'
    | 'post_comment'
    | 'post_like'


export interface Notification {
    id: string
    type: NotificationType
    actorName: string
    payload: Record<string, unknown> // []=? explain in detailed what is Record and why we use it 
    read:   boolean
    created_at: string
}


export const mockNotifications: Notification[] = [
    {
        id: '1',
        type: 'post_comment',
        actorName: 'Sofia Martinez',
        payload: {
            postId: 'post-42',
            commentText: 'This distinction between transparency and interpretability is essential.',
        },
        read: false,
        created_at: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    },
    {
        id: '2',
        type: 'post_like',
        actorName: 'Marcus Chen',
        payload: {
            postId: 'post-15',
        },
        read: false,
        created_at: new Date(Date.now() - 38 * 60 * 1000).toISOString(),
    },
    {
        id: '3',
        type: 'post_like',
        actorName: 'Amara Okafor',
        payload: {
            postId: 'post-15',
        },
        read: true,
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: '4',
        type: 'new_message',
        actorName: "Liam O'Connor",
        payload: {
            conversationId: 'conv-7',
            preview: 'Hey, are we still on for tonight?',
        },
        read: true,
        created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: '5',
        type: 'post_comment',
        actorName: 'Priya Patel',
        payload: {
            postId: 'post-88',
            commentText: "I'd love your perspective on designing for expert audiences",
        },
        read: true,
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: '6',
        type: 'friend_accepted',
        actorName: 'Dr. James Whitfield',
        payload: {},
        read: true,
        created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: '7',
        type: 'post_comment',
        actorName: 'Nadia Hassan',
        payload: {
            postId: 'post-33',
            commentText: 'What Memory Teaches Us About Learning is a great read',
        },
        read: true,
        created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
]