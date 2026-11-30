export interface ConversationParticipantResponse {
    id: number;
    user_id: number;
    username: string;
}

export interface ConversationResponse {
    id: number;
    created_at: string;
    updated_at: string;
    participants: ConversationParticipantResponse[];
    last_message: string | null;
    unread_count: number;
}



export interface ConversationCreate {
    recipient_id: number;
}




export interface MessageCreate {
    content: string;
}


export interface MessageResponse {
    id: number;
    sender_id: number;
    conversation_id: number;
    content: string;
    created_at: string;
}

export interface NotificationResponse {
    id: number;
    user_id: number;
    content: string;
    is_read: boolean;
    created_at: string;
}