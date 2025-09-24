import { router, protectedProcedure } from '../init'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createProjectSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
})

const createFileSchema = z.object({
  name: z.string(),
  content: z.string(),
  language: z.string().optional(),
  projectId: z.string(),
})

export const projectRouter = router({
  create: protectedProcedure
    .input(createProjectSchema)
    .mutation(async ({ input, ctx }) => {
      try {
        const project = await prisma.project.create({
          data: {
            ...input,
            userId: ctx.user.id,
          },
        })

        return project
      } catch (error) {
        console.error('Create project error:', error)
        throw new Error('Failed to create project')
      }
    }),

  getAll: protectedProcedure.query(async ({ ctx }) => {
    try {
      const projects = await prisma.project.findMany({
        where: { userId: ctx.user.id },
        include: {
          files: true,
          _count: {
            select: { files: true },
          },
        },
        orderBy: { updatedAt: 'desc' },
      })

      return projects
    } catch (error) {
      console.error('Get projects error:', error)
      throw new Error('Failed to fetch projects')
    }
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      try {
        const project = await prisma.project.findUnique({
          where: { id: input.id },
          include: {
            files: true,
          },
        })

        if (!project) {
          throw new Error('Project not found')
        }

        return project
      } catch (error) {
        console.error('Get project error:', error)
        throw new Error('Failed to fetch project')
      }
    }),

  createFile: protectedProcedure
    .input(createFileSchema)
    .mutation(async ({ input }) => {
      try {
        const file = await prisma.file.create({
          data: input,
        })

        return file
      } catch (error) {
        console.error('Create file error:', error)
        throw new Error('Failed to create file')
      }
    }),

  updateFile: protectedProcedure
    .input(z.object({
      id: z.string(),
      content: z.string(),
    }))
    .mutation(async ({ input }) => {
      try {
        const file = await prisma.file.update({
          where: { id: input.id },
          data: { content: input.content },
        })

        return file
      } catch (error) {
        console.error('Update file error:', error)
        throw new Error('Failed to update file')
      }
    }),

  deleteFile: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      try {
        await prisma.file.delete({
          where: { id: input.id },
        })

        return { success: true }
      } catch (error) {
        console.error('Delete file error:', error)
        throw new Error('Failed to delete file')
      }
    }),
})
