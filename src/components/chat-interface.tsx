'use client'

import { useState } from 'react'
import { trpc } from '@/lib/trpc'
import { Button } from '@/components/ui/button'
import { useSession } from 'next-auth/react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: Date
}

export function ChatInterface() {
  const { data: session, status } = useSession()
  const [message, setMessage] = useState('')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])

  const chatMutation = trpc.ai.chat.useMutation()
  const conversationsQuery = trpc.ai.getConversations.useQuery()

  if (status === 'loading') {
    return <div>Carregando...</div>
  }

  if (!session) {
    return <div>Por favor, faça login para usar o chat.</div>
  }

  const handleSendMessage = async () => {
    if (!message.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      createdAt: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setMessage('')

    try {
      const result = await chatMutation.mutateAsync({
        message,
        conversationId: conversationId || undefined,
      })

      if (!conversationId) {
        setConversationId(result.conversationId)
      }

      const assistantMessage: Message = {
        id: Date.now().toString() + '_assistant',
        role: 'assistant',
        content: result.response,
        createdAt: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Chat error:', error)
    }
  }

  return (
    <div className="flex flex-col h-96">
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-4 rounded-2xl max-w-[80%] ${
              msg.role === 'user'
                ? 'bg-zinc-900 dark:bg-zinc-100 ml-auto text-white dark:text-zinc-900'
                : 'bg-zinc-100 dark:bg-zinc-800 mr-auto text-zinc-900 dark:text-zinc-100'
            }`}
          >
            <div className="text-xs font-medium mb-2 opacity-70">
              {msg.role === 'user' ? 'You' : 'AI Assistant'}
            </div>
            <div className="text-sm leading-relaxed">{msg.content}</div>
          </div>
        ))}
        {chatMutation.isPending && (
          <div className="bg-zinc-100 dark:bg-zinc-800 mr-auto p-4 rounded-2xl max-w-[80%]">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse delay-75"></div>
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse delay-150"></div>
              <span className="text-sm text-zinc-600 dark:text-zinc-400 ml-2">AI is thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex space-x-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask me anything about development..."
          className="flex-1 px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:focus:ring-zinc-400 transition-colors"
          disabled={chatMutation.isPending}
        />
        <Button
          onClick={handleSendMessage}
          disabled={chatMutation.isPending || !message.trim()}
          size="sm"
          className="px-6"
        >
          Send
        </Button>
      </div>

      {conversationsQuery.data && conversationsQuery.data.length > 0 && (
        <div className="mt-6">
          <h3 className="text-zinc-900 dark:text-zinc-100 font-medium mb-3">Recent Conversations</h3>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {conversationsQuery.data.map((conv: any) => (
              <button
                key={conv.id}
                onClick={() => setConversationId(conv.id)}
                className={`w-full text-left p-3 rounded-xl text-sm transition-colors ${
                  conversationId === conv.id
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
                    : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                }`}
              >
                {conv.title || 'Untitled Conversation'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
