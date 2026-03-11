import { getProjectBySlug } from '@/lib/sanity'
import { notFound } from 'next/navigation'
import NDAClient from './client'

export default async function NDAPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug)

  if (!project || !project.isNDA) {
    notFound()
  }

  return <NDAClient project={project} />
}
