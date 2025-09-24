import { router, protectedProcedure } from '../init'
import { ChatOpenAI } from '@langchain/openai'
import { HumanMessage, AIMessage, SystemMessage } from '@langchain/core/messages'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const chatSchema = z.object({
  message: z.string(),
  conversationId: z.string().optional(),
})

const generateCodeSchema = z.object({
  prompt: z.string(),
  language: z.string().optional(),
  projectId: z.string().optional(),
})

export const aiRouter = router({
  chat: protectedProcedure
    .input(chatSchema)
    .mutation(async ({ input, ctx }) => {
      try {
        const { message, conversationId } = input

        // Initialize OpenAI model
        const model = new ChatOpenAI({
          modelName: 'gpt-4',
          temperature: 0.7,
          openAIApiKey: process.env.OPENAI_API_KEY,
        })

        // Create or get conversation
        let conversation
        if (conversationId) {
          conversation = await prisma.conversation.findUnique({
            where: { id: conversationId },
            include: { messages: { orderBy: { createdAt: 'asc' } } },
          })
        } else {
          conversation = await prisma.conversation.create({
            data: {
              title: message.slice(0, 50) + '...',
              userId: ctx.user.id,
            },
            include: { messages: true },
          })
        }

        if (!conversation) {
          throw new Error('Conversation not found')
        }

        // Prepare messages for LangChain
        const messages = conversation.messages.map((msg: any) => {
          switch (msg.role) {
            case 'user':
              return new HumanMessage(msg.content)
            case 'assistant':
              return new AIMessage(msg.content)
            case 'system':
              return new SystemMessage(msg.content)
            default:
              return new HumanMessage(msg.content)
          }
        })

        // Add current user message
        messages.push(new HumanMessage(message))

        // Get AI response
        const response = await model.invoke(messages)
        const aiResponse = response.content as string

        // Save messages to database
        await prisma.message.create({
          data: {
            role: 'user',
            content: message,
            conversationId: conversation.id,
          },
        })

        await prisma.message.create({
          data: {
            role: 'assistant',
            content: aiResponse,
            conversationId: conversation.id,
          },
        })

        return {
          response: aiResponse,
          conversationId: conversation.id,
        }
      } catch (error) {
        console.error('Chat error:', error)
        throw new Error('Failed to process chat message')
      }
    }),

  generateCode: protectedProcedure
    .input(generateCodeSchema)
    .mutation(async ({ input, ctx }) => {
      try {
        const { prompt, language = 'javascript', projectId } = input

        const model = new ChatOpenAI({
          modelName: 'gpt-4',
          temperature: 0.3,
          openAIApiKey: process.env.OPENAI_API_KEY,
        })

        const systemPrompt = `You are an expert ${language} developer. Generate clean, well-documented, and efficient code based on the user's requirements. Include comments and follow best practices.`

        const messages = [
          new SystemMessage(systemPrompt),
          new HumanMessage(`Generate ${language} code for: ${prompt}`),
        ]

        const response = await model.invoke(messages)
        const generatedCode = response.content as string

        // Save to project if provided
        if (projectId) {
          await prisma.file.create({
            data: {
              name: `generated-${Date.now()}.${language === 'javascript' ? 'js' : language === 'typescript' ? 'ts' : 'txt'}`,
              content: generatedCode,
              language,
              projectId,
            },
          })
        }

        return {
          code: generatedCode,
          language,
        }
      } catch (error) {
        console.error('Code generation error:', error)
        throw new Error('Failed to generate code')
      }
    }),

  getConversations: protectedProcedure.query(async ({ ctx }) => {
    try {
      const conversations = await prisma.conversation.findMany({
        where: { userId: ctx.user.id },
        include: {
          messages: {
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
        orderBy: { updatedAt: 'desc' },
      })

      return conversations
    } catch (error) {
      console.error('Get conversations error:', error)
      throw new Error('Failed to fetch conversations')
    }
  }),
})
