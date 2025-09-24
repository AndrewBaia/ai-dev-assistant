import Link from 'next/link'
import { Github, Linkedin, Heart, Code } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Logo and Description */}
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-zinc-900 to-zinc-700 dark:from-zinc-100 dark:to-zinc-300">
              <Code className="h-4 w-4 text-white dark:text-zinc-900" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                AI Dev Assistant
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Powered by modern technologies
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <Link
                href="https://github.com/AndrewBaia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
              >
                <Github className="h-5 w-5" />
                <span className="text-sm font-medium">GitHub</span>
              </Link>

              <Link
                href="https://www.linkedin.com/in/andrewbaia/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="text-sm font-medium">LinkedIn</span>
              </Link>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-zinc-200 dark:bg-zinc-700" />

            {/* Made with Love */}
            <div className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-400">
              <span className="text-sm">Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span className="text-sm">by Andrew Baía</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-zinc-600 dark:text-zinc-400">
              <span>© 2025 Andrew Baía</span>
              <span>•</span>
              <span>AI Development Assistant</span>
            </div>

            <div className="flex items-center space-x-4 text-sm">
              <span className="text-zinc-600 dark:text-zinc-400">Built with:</span>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                  Next.js
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                  TypeScript
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                  LangChain
                </span>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                  tRPC
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

