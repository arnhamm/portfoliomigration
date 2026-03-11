'use client'

import { useState } from 'react'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import { urlForImage } from '@/sanity/lib/image'
import type { Project } from '@/types/project'

const NDA_PASSWORD = 'NABHomeLoan25'

export default function NDAClient({ project }: { project: Project }) {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')

  // Check sessionStorage on mount
  if (typeof window !== 'undefined') {
    const stored = sessionStorage.getItem('nda_authenticated')
    if (stored === 'true' && !isAuthenticated) {
      setIsAuthenticated(true)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === NDA_PASSWORD) {
      setIsAuthenticated(true)
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('nda_authenticated', 'true')
      }
      setError('')
    } else {
      setError('Incorrect password. Please contact me for access.')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Protected Content</h1>
          <p className="text-gray-600 mb-6">
            This work is under NDA – contact me for access.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter password"
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Access
            </button>
          </form>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <a
              href="mailto:arnham.markac@gmail.com"
              className="block text-center text-blue-600 hover:text-blue-700 font-medium"
            >
              Email me for access
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative">
        {project.heroImage && (
          <div className="aspect-video relative overflow-hidden bg-gray-900">
            <Image
              src={urlForImage(project.heroImage).width(1920).height(1080).url()}
              alt={project.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-32 pb-16">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded">
                NDA Protected
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{project.name}</h1>
            <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
              <span>{project.roleTitle}</span>
              <span>•</span>
              <span>{project.client}</span>
              <span>•</span>
              <span>{project.year}</span>
            </div>
            {project.summary && (
              <p className="text-lg text-gray-700">{project.summary}</p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {project.overview && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
            <div className="prose prose-lg max-w-none">
              <PortableText value={project.overview} />
            </div>
          </section>
        )}

        {project.problem && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Problem</h2>
            <div className="prose prose-lg max-w-none">
              <PortableText value={project.problem} />
            </div>
          </section>
        )}

        {project.approach && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Approach</h2>
            <div className="prose prose-lg max-w-none">
              <PortableText value={project.approach} />
            </div>
          </section>
        )}

        {project.solution && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Solution</h2>
            <div className="prose prose-lg max-w-none">
              <PortableText value={project.solution} />
            </div>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((image: any, idx: number) => (
                <div key={idx} className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={urlForImage(image).width(800).height(450).url()}
                    alt={image.caption || `${project.name} - Image ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                  {image.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-3 text-sm">
                      {image.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {project.outcomes && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Outcomes</h2>
            <div className="prose prose-lg max-w-none">
              <PortableText value={project.outcomes} />
            </div>
          </section>
        )}

        {project.reflection && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What I Learned</h2>
            <div className="prose prose-lg max-w-none">
              <PortableText value={project.reflection} />
            </div>
          </section>
        )}

        <div className="pt-8 border-t border-gray-200">
          <Link
            href="/work"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all work
          </Link>
        </div>
      </div>
    </div>
  )
}
