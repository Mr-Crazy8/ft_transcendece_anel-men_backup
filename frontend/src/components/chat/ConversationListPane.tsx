import { useState } from "react";
import ConversationItem from "./ConversationItem";
import type { ConversationResponse } from "../../types/api";
import { formatDate } from "../../utils/datetime";


type ConversationListPaneProps = {
    conversations: ConversationResponse[]
    currentUserId: number | null
    selectedConversationId: number | null
    onSelectConversation: (id: number) => void
}

export function conversationName(conversation: ConversationResponse, currentUserId: number | null)
{
    const others = conversation.participants.filter((participant) => participant.user_id !== currentUserId)

    const names = others.map((participant) => participant.username).filter(Boolean)
    return names.length > 0 ? names.join(", ") : `Conversation ${conversation.id}`
}




export default function ConversationListPane({ conversations, currentUserId, selectedConversationId, onSelectConversation } : ConversationListPaneProps) {

    const [searchQuery, setSearchQuery] = useState('')

    const filteredConversations = conversations.filter((conversation) => conversationName(conversation, currentUserId).toLowerCase().includes(searchQuery.toLowerCase()))


    return (
        <div className="flex flex-col h-full bg-[#14151C] p-3 sm:p-4">
            <div className="mb-4">
                <input 
                    type="search"
                    aria-label="Search conversations"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 rounded-md bg-[#1a1b22] border border-[#2a2b35] text-base sm:text-sm text-[#F4F4F7] placeholder-[#5D5E6B] focus:outline-none focus:border-[#6C63FF]"
                />
            </div>
            <div className="flex-1 overflow-y-auto space-y-1">
                {
                    filteredConversations.map((conversation) => (
                        <ConversationItem
                            key={conversation.id}
                            name={conversationName(conversation, currentUserId)}
                            lastMessage={conversation.last_message}
                            unreadCount={conversation.unread_count}
                            updatedAt={formatDate(conversation.updated_at)}
                            isSelected={selectedConversationId === conversation.id}
                            onSelect={() => onSelectConversation(conversation.id)}                        
                        />
                    ))}
                {
                    filteredConversations.length === 0 && (
                        <div className="text-center text-xs text-[#5D5E6B] py-8">
                            {conversations.length === 0 ? "No conversations yet" : "No conversation found"}
                        </div>
                    )}
            </div>
        </div>
    )
}