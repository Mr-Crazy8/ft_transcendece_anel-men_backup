import { useState, useEffect, useRef } from 'react'
import Sidebar from './components/ui/Sidebar'
import NotificationSection from './components/NotificationSection'
import MessageBubble from './components/chat/MessageBubble'
import MessageComposer from './components/chat/MessageComposer'
import ConversationListPane, { conversationName} from './components/chat/ConversationListPane'
import TopNavbar from './components/ui/TopNavbar'
import { chatApi } from './api/chatApi'
import { socketManager } from './api/socket'
import type { ConversationResponse, MessageResponse } from './types/api'
import Router, { navigate, useHashRoute, AUTH_ROUTES } from './router'
import { useAuth } from './utils/api'

type NavigationTab = 'feed' | 'explore' | 'connections' | 'messages' | 'notifications' | 'settings'

//const currentUserId = 1 // Placeholder for the current authenticated user's ID 




export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('feed')
  const [messages, setMessages] = useState<MessageResponse[]>([])
  
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null)

  const [conversations, setConversations] = useState<ConversationResponse[]>([])

  const [NotificationsRefresh, setNotificationsRefresh] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')

  // ── CHANGED: the signed-in user comes from the shared auth store (not a
  // one-off /auth/me call), so the shell reacts to login and logout.
  const user = useAuth()
  const currentUserId = user?.id ?? null

  const route = useHashRoute()
  const isAuthRoute = AUTH_ROUTES.includes(route)

  const joinedConversationId = useRef<number | null>(null)


  // ── CHANGED: three-way gate — logged-out visitors only see the auth pages,
  // logged-in visitors never see them, and the sidebar tracks the hash route.
  useEffect(() => {
    if (!user && !isAuthRoute)
      navigate('/login')
    else if (user && isAuthRoute)
      navigate('/')
  }, [user, isAuthRoute])

  useEffect(() => {
    if (route === 'explore')
      setActiveTab('explore')
    else if (route === 'settings')
      setActiveTab('settings')
    else if (route === '')
      setActiveTab('feed')
  }, [route])






  useEffect(() => {
    if (currentUserId === null) return
    chatApi.fetchConversations().then(setConversations).catch(console.error)
  }, [currentUserId])


  
  useEffect(() => {

    if (currentUserId === null) return 

    socketManager.connect()

    const handleNewMessage = (newMessage: MessageResponse) => {
      const isOpen = newMessage.conversation_id === joinedConversationId.current

      if (isOpen) {
        setMessages((prev) => prev.some((m) => m.id === newMessage.id) ? prev : [...prev, newMessage])
        chatApi.fetchMessages(newMessage.conversation_id).then(setMessages).catch(console.error)
      }
      chatApi.fetchConversations().then(setConversations).catch(console.error)
    }
    const handleNewNotification = () => {
      setNotificationsRefresh((prev) => prev + 1)
    }

    const handleNewConversation = () => {
      chatApi.fetchConversations().then(setConversations).catch(console.error)
    }

    const handleConnect = () => {
      if (joinedConversationId.current !== null) {
        socketManager.emit('conversation:join', { conversation_id: joinedConversationId.current})
      }
    }

    socketManager.on('message:new', handleNewMessage)
    socketManager.on('notification:new', handleNewNotification)
    socketManager.on('conversation:new', handleNewConversation)
    socketManager.on('connect', handleConnect)

    return () => {
      socketManager.off('message:new', handleNewMessage)
      socketManager.off('notification:new', handleNewNotification)
      socketManager.off('conversation:new', handleNewConversation)
      socketManager.off('connect', handleConnect)
      socketManager.disconnect()
    }

  }, [currentUserId])

  useEffect(() => {
    if (selectedConversationId === null) return

    joinedConversationId.current = selectedConversationId
    

    socketManager.emit('conversation:join', { conversation_id: selectedConversationId})

    chatApi.fetchMessages(selectedConversationId).then((history) => {
      setMessages(history)
      chatApi.fetchConversations().then(setConversations).catch(console.error)}).catch(console.error)


    return () => {
      joinedConversationId.current = null
      socketManager.emit('conversation:leave', { conversation_id: selectedConversationId})
      setMessages([])
    }
  }, [selectedConversationId])




  // ── CHANGED: logged-out visitors render the auth pages on their own,
  // without the app chrome. (Redirect happens in the effect above.)
  if (!user)
    return isAuthRoute ? <Router /> : null

  // ── CHANGED: sidebar tabs drive the hash route so the two stay in sync.
  const handleTabChange = (tab: NavigationTab) => {
    if (tab === 'feed')
      navigate('/')
    else if (tab === 'explore')
      navigate('/explore')
    else if (tab === 'settings')
      navigate('/settings')
    setActiveTab(tab)
  }


  const selectedConversation = conversations.find(
    (c) => c.id === selectedConversationId
  )

  const conversationTitle = selectedConversation ? conversationName(selectedConversation, currentUserId) : null

  const conversationMessages = messages.filter(
    (msg) => msg.conversation_id === selectedConversationId
  )

  const handleSendMessage = (text: string) => {
    if (!selectedConversationId) return


    try {
      socketManager.emit('message:send', {
        conversation_id: selectedConversationId,
        content: text
      })
    } catch (error) { console.error('Error sending message: ', error) }
  }

  return (

    <div className="min-h-screen bg-[#0E0F13] text-[#F4F4F7] flex flex-col">

      <TopNavbar onSearchChange={setSearchQuery} searchQuery={searchQuery}/>

      <div className="flex-1   flex flex-col md:flex-row overflow-hidden  ">

          <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

          {activeTab === 'notifications' && <NotificationSection key={NotificationsRefresh} />}

          {activeTab === 'messages' && (
            <div className="flex flex-col md:flex-row flex-1  overflow-hidden">

              <div className="w-full md:w-80 shrink-0 border-b md:border-b-0 md:border-r border-[#2A2B35]">
                
                <ConversationListPane
                  conversations={conversations}
                  currentUserId={currentUserId}
                  selectedConversationId={selectedConversationId}
                  onSelectConversation={setSelectedConversationId}
                />
              </div>  

              <div className="flex-1 flex flex-col h-full bg-[#14151C]">
                    <div className="p-4 border-b border-[#2A2B35] bg-[#1A1B22]">
                          <h1 className="text-sm font-semibold text-[#F4F4F7]">
                            {conversationTitle ?? 'Select a conversation'}
                          </h1>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-3">
                      {conversationMessages.map((msg) => (
                        <MessageBubble
                          key={msg.id}
                          message={msg}
                          isCurrentUser={msg.sender_id === currentUserId}
                        />
                      ))}
                      {conversationMessages.length === 0 && (
                        <div className="text-center text-xs text-[#5D5E6B] py-8">
                          NO messages yet. Start the conversation!
                        </div>
                      )}
                    </div>
                    <MessageComposer onSendMessage={handleSendMessage} />
              </div>
            </div>
          )}

          {activeTab !== 'notifications' && activeTab !== 'messages' && <Router />}
      </div>
    </div>
  )
}




// import { useState } from 'react'
// import Sidebar from './components/ui/Sidebar'
// import NotificationSection from './components/NotificationSection'
// import  MessageBubble  from './components/chat/MessageBubble'
// import MessageComposer from './components/chat/MessageComposer'
// import ConversationListPane from './components/chat/ConversationListPane'
// import  { mockMessages, type Message } from './data/mockMessages'
// import  { mockConversations} from './data/mockMessages'
// import TopNavbar from './components/ui/TopNavbar'


// type NavigationTab = 'notifications' | 'messages'



// export default function App()
// {
//   const [activeTab, setActiveTab] = useState<NavigationTab>('notifications')
//   const [messages, setMesssage] = useState<Message[]>(mockMessages)
//   const [selectedConversationId, setSelectedConversationId] = useState<string>(mockConversations[0].id)


//   const selectedConversation = mockConversations.find((c) => c.id === selectedConversationId)

//   const conversationMessages = messages.filter(
//     (msg) => msg.conversationId === selectedConversationId
//   )


//   // const handleSelectConverstaion = (id: string) => {
//   //   setSelectedConversationId(id)
//   // }


//   const handleSendMessage = (text: string) => {
//     const newMessage: Message = {
//       id: `msg-${Date.now()}`,
//       conversationId: selectedConversationId,
//       senderId: 'current-user',
//       content: text,
//       createdAt: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
//     }
//     setMesssage((prev) => [...prev, newMessage])
//   }


  
// const [searchQuery, setSearchQuery] = useState('')




//   return (
//     <div className="min-h-screen bg-[#0E0F13] text-[#F4F4F7]">
//       <TopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

//       <div className="w-full max-w-6xl h-[90vh] mx-auto bg-[#14151C] border border-[#2A2B35] rounded-xl overflow-hidden  flex">

//         <Sidebar activeTab={activeTab} onTabChange={setActiveTab}/>

//           <div className="flex-1 flex flex-col overflow-hidden">

//             {activeTab === 'notifications' && (<NotificationSection/>)}
//             {activeTab === 'messages' && (
//               <div className="flex flex-col h-full">
//                   <div className='flex flex-1'>
//                     <ConversationListPane 
//                       selectedConversationId={selectedConversationId}
//                       onSelectConversation={setSelectedConversationId}
//                     />
//                   </div>
//                   <div className="flex-1 flex flex-col">
//                     <div className="P-4 border-b border-[#2A2B35] bg-[#1A1B22]">
//                       <h1 className="text-sm font-semibold text-[#F4F4F7]">
//                       {selectedConversation?.participantName || 'Select a conversation'}
//                       </h1>
//                     </div>
//                     <div className="flex-1 p-4 overflow-y-auto space-y-3">
//                       {conversationMessages.map((msg) => (
//                         <MessageBubble
//                         key={msg.id}
//                         message={msg}
//                         isCurrentUser={msg.sender_id === currentUserId}
//                         />
//                       ))}
//                       {conversationMessages.length === 0 && (
//                       <div className="text-center text-xs text-[#5D5E6B] py-8">
//                         No messages yet. Start the conversation!
//                       </div>
//                     )}
//                   </div>
//                     <MessageComposer onSendMessage={handleSendMessage} />
//                 </div>
//               </div>
//             )}
//           </div>
//       </div>
//     </div>
//   )
// }