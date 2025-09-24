'use client'

import { signIn, getProviders } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Github, Chrome } from 'lucide-react'

export default function SignInPage() {
  const [providers, setProviders] = useState<any>(null)

  useEffect(() => {
    const fetchProviders = async () => {
      const res = await getProviders()
      setProviders(res)
    }
    fetchProviders()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 flex items-center justify-center">
      <div className="w-full max-w-md p-8">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-lg border border-zinc-200 dark:border-zinc-800">
          <div className="text-center mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-700 dark:from-zinc-100 dark:to-zinc-300 mx-auto mb-4">
              <span className="text-white dark:text-zinc-900 text-xl font-bold">AI</span>
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              Welcome to AI Dev Assistant
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Sign in to access your AI-powered development tools
            </p>
          </div>

          <div className="space-y-4">
            {providers &&
              Object.values(providers).map((provider: any) => (
                <Button
                  key={provider.name}
                  onClick={() => signIn(provider.id, { callbackUrl: '/' })}
                  className="w-full flex items-center justify-center space-x-3 h-12"
                  variant={provider.id === 'google' ? 'default' : 'outline'}
                >
                  {provider.id === 'google' && <Chrome className="h-5 w-5" />}
                  {provider.id === 'github' && <Github className="h-5 w-5" />}
                  <span>Continue with {provider.name}</span>
                </Button>
              ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              By signing in, you agree to our terms of service and privacy policy
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}



