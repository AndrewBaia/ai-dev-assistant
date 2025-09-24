'use client'

import { useState } from 'react'
import { trpc } from '@/lib/trpc'
import { Button } from '@/components/ui/button'
import { useSession } from 'next-auth/react'

export function ProjectManager() {
  const { data: session, status } = useSession()
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [codePrompt, setCodePrompt] = useState('')
  const [generatedCode, setGeneratedCode] = useState('')

  const createProjectMutation = trpc.project.create.useMutation()
  const projectsQuery = trpc.project.getAll.useQuery()
  const projectQuery = trpc.project.getById.useQuery(
    { id: selectedProject! },
    { enabled: !!selectedProject }
  )
  const generateCodeMutation = trpc.ai.generateCode.useMutation()

  if (status === 'loading') {
    return <div>Carregando...</div>
  }

  if (!session) {
    return <div>Por favor, faça login para gerenciar projetos.</div>
  }

  const handleCreateProject = async () => {
    if (!projectName.trim()) return

    try {
      await createProjectMutation.mutateAsync({
        name: projectName,
        description: projectDescription,
      })

      setProjectName('')
      setProjectDescription('')
      projectsQuery.refetch()
    } catch (error) {
      console.error('Create project error:', error)
    }
  }

  const handleGenerateCode = async () => {
    if (!codePrompt.trim() || !selectedProject) return

    try {
      const result = await generateCodeMutation.mutateAsync({
        prompt: codePrompt,
        language: 'javascript',
        projectId: selectedProject,
      })

      setGeneratedCode(result.code)
      projectQuery.refetch()
    } catch (error) {
      console.error('Generate code error:', error)
    }
  }

  return (
    <div className="space-y-6">
      {/* Create Project Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Create New Project</h3>
        <input
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="Project name"
          className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:focus:ring-zinc-400 transition-colors"
        />
        <textarea
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Project description (optional)"
          className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:focus:ring-zinc-400 transition-colors resize-none"
          rows={3}
        />
        <Button
          onClick={handleCreateProject}
          disabled={createProjectMutation.isPending || !projectName.trim()}
          className="w-full"
        >
          Create Project
        </Button>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Your Projects</h3>
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {projectsQuery.data?.map((project: any) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                selectedProject === project.id
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-lg scale-[1.02]'
                  : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 hover:scale-[1.01]'
              }`}
            >
              <div className="font-medium mb-1">{project.name}</div>
              {project.description && (
                <div className="text-sm opacity-70 mb-2">{project.description}</div>
              )}
              <div className="text-xs opacity-60">
                {project._count.files} files
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Code Generation Section */}
      {selectedProject && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Generate Code</h3>
          <textarea
            value={codePrompt}
            onChange={(e) => setCodePrompt(e.target.value)}
            placeholder="Describe what code you want to generate..."
            className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:focus:ring-zinc-400 transition-colors resize-none"
            rows={4}
          />
          <Button
            onClick={handleGenerateCode}
            disabled={generateCodeMutation.isPending || !codePrompt.trim()}
            className="w-full"
          >
            Generate Code
          </Button>
        </div>
      )}

      {/* Generated Code Display */}
      {generatedCode && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Generated Code</h3>
          <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl p-4 overflow-x-auto">
            <pre className="text-zinc-800 dark:text-zinc-200 text-sm">
              <code>{generatedCode}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Project Files */}
      {selectedProject && projectQuery.data && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Project Files</h3>
          <div className="space-y-3 max-h-32 overflow-y-auto">
            {projectQuery.data.files.map((file: any) => (
              <div key={file.id} className="bg-zinc-50 dark:bg-zinc-800 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700">
                <div className="font-medium text-zinc-900 dark:text-zinc-100 mb-1">{file.name}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                  {file.language || 'Unknown'} • {file.content.length} characters
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
