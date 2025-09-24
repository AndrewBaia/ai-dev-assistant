import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create a sample user (for development)
  const sampleUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      emailVerified: new Date(),
    },
  })

  // Create a sample project
  const sampleProject = await prisma.project.upsert({
    where: {
      id: 'sample-project-1',
    },
    update: {},
    create: {
      id: 'sample-project-1',
      name: 'Sample AI Project',
      description: 'A demonstration project showcasing AI development capabilities',
      userId: sampleUser.id,
      files: {
        create: [
          {
            name: 'README.md',
            content: `# Sample AI Project

This is a sample project to demonstrate the AI Development Assistant capabilities.

## Features

- AI-powered code generation
- Intelligent chat interface
- Project management
- Type-safe APIs with tRPC

## Technologies

- Next.js 15
- TypeScript
- Tailwind CSS
- Prisma ORM
- LangChain + LangGraph
- tRPC
- NextAuth.js
`,
            language: 'markdown',
          },
          {
            name: 'utils.ts',
            content: `// Utility functions for the AI Development Assistant

export function formatCode(code: string): string {
  // Basic code formatting utility
  return code
    .split('\\n')
    .map(line => line.trim())
    .join('\\n')
    .trim()
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/
  return emailRegex.test(email)
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}`,
            language: 'typescript',
          },
        ],
      },
    },
  })

  // Create a sample conversation
  await prisma.conversation.upsert({
    where: {
      id: 'sample-conversation-1',
    },
    update: {},
    create: {
      id: 'sample-conversation-1',
      title: 'Getting Started with AI Development',
      userId: sampleUser.id,
      messages: {
        create: [
          {
            role: 'user',
            content: 'How can I get started with AI development using modern tools?',
          },
          {
            role: 'assistant',
            content: `Great question! Here's how to get started with AI development using modern tools:

## 1. Choose Your Tech Stack
- **Frontend**: Next.js + TypeScript + Tailwind CSS
- **Backend**: tRPC for type-safe APIs
- **Database**: Prisma ORM with PostgreSQL
- **AI**: LangChain + LangGraph + OpenAI

## 2. Key Concepts
- **LangChain**: Framework for building LLM applications
- **LangGraph**: For creating complex AI workflows
- **tRPC**: End-to-end type safety
- **Prisma**: Type-safe database access

## 3. Best Practices
- Always use TypeScript for better DX
- Implement proper error handling
- Use environment variables for secrets
- Follow component composition patterns

Would you like me to help you build something specific?`,
          },
        ],
      },
    },
  })

  console.log('✅ Database seeded successfully!')
  console.log('Sample user:', sampleUser.email)
  console.log('Sample project:', sampleProject.name)
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
