'use client'

import { ChatInterface } from '@/components/chat-interface'
import { ProjectManager } from '@/components/project-manager'
import { Header } from '@/components/header'
import { Bot, Code, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <Header />
      <main className="container mx-auto px-4 py-12 min-h-screen">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800 px-4 py-2 rounded-full text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-6">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Development Platform</span>
          </div>

          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 leading-tight">
            Build Faster with
            <span className="bg-gradient-to-r from-zinc-600 to-zinc-900 dark:from-zinc-400 dark:to-zinc-100 bg-clip-text text-transparent"> AI Intelligence</span>
          </h1>

          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto mb-8 leading-relaxed">
            Experience the future of development with our AI-powered assistant.
            Powered by Next.js, TypeScript, LangChain & LangGraph for unparalleled productivity.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center space-x-2 bg-white dark:bg-zinc-800 px-4 py-2 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700">
              <Bot className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">AI Chat</span>
            </div>
            <div className="flex items-center space-x-2 bg-white dark:bg-zinc-800 px-4 py-2 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700">
              <Code className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Code Generation</span>
            </div>
            <div className="flex items-center space-x-2 bg-white dark:bg-zinc-800 px-4 py-2 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700">
              <Sparkles className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Project Management</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-lg border border-zinc-200 dark:border-zinc-800 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700">
                <Bot className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                AI Chat Assistant
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
              Engage in intelligent conversations with our AI assistant powered by LangChain and OpenAI GPT-4.
              Get instant help with coding questions, debugging, and development guidance.
            </p>
            <ChatInterface />
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-lg border border-zinc-200 dark:border-zinc-800 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700">
                <Code className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                Project Manager
              </h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
              Organize your development projects with AI-powered code generation.
              Create, manage, and collaborate on projects with intelligent assistance.
            </p>
            <ProjectManager />
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
            Built with Modern Technologies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Next.js 15', description: 'React Framework' },
              { name: 'TypeScript', description: 'Type Safety' },
              { name: 'LangChain', description: 'AI Framework' },
              { name: 'tRPC', description: 'Type-Safe APIs' },
              { name: 'Prisma', description: 'Database ORM' },
              { name: 'Tailwind', description: 'Modern CSS' },
              { name: 'NextAuth', description: 'Authentication' },
              { name: 'Docker', description: 'Containerization' }
            ].map((tech) => (
              <div key={tech.name} className="bg-white dark:bg-zinc-900 rounded-lg p-4 shadow-sm border border-zinc-200 dark:border-zinc-800">
                <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">{tech.name}</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
