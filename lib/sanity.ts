import { client } from '@/sanity/lib/client'
import { projectsQuery, featuredProjectsQuery, projectBySlugQuery } from '@/sanity/lib/queries'
import type { Project } from '@/types/project'

export async function getProjects(): Promise<Project[]> {
  return await client.fetch(projectsQuery)
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return await client.fetch(featuredProjectsQuery)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return await client.fetch(projectBySlugQuery, { slug })
}
