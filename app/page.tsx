import { getFeaturedProjects } from '@/lib/sanity'
import Link from 'next/link'
import Image from 'next/image'
import { urlForImage } from '@/sanity/lib/image'

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects()

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Principal Product Designer based in Melbourne, Australia.
            </h1>
            <p className="text-xl text-gray-600 max-w-xl">
              I use human-centred design to create innovative, engaging and accessible user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/work"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                View my work
              </Link>
              <a
                href="mailto:arnham.markac@gmail.com"
                className="inline-flex items-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors font-medium"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="relative h-64 lg:h-80">
            {/* Turtle SVG placeholder - replace with actual SVG */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
              <span className="text-sm text-gray-500">Turtle mark SVG</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      {featuredProjects.length > 0 && (
        <section className="bg-gray-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Selected work</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <Link
                  key={project._id}
                  href={project.isNDA ? `/private/${project.slug.current}` : `/work/${project.slug.current}`}
                  className="group block"
                >
                  <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                    {project.cardImage && (
                      <div className="aspect-video relative overflow-hidden bg-gray-100">
                        <Image
                          src={urlForImage(project.cardImage).width(800).height(450).url()}
                          alt={project.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="mb-2">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-500 mb-2">
                          {project.tags?.slice(0, 2).join(' · ') || project.client}
                        </p>
                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                          {project.name}
                        </h3>
                        <p className="text-gray-600 text-sm">{project.summary}</p>
                      </div>
                      <span className="mt-auto text-sm font-medium text-blue-600 group-hover:underline">
                        View case study →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Teaser */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About</h2>
          <p className="text-gray-700 mb-4">
            I believe great design goes beyond aesthetics—it's about impact, strategy, inclusion, and crafting meaningful experiences that drive real results.
          </p>
          <p className="text-gray-700 mb-6">
            I am a highly accomplished Principal Product Designer with extensive experience driving user-centered design and digital transformation across government, NGOs, and corporate sectors. Proven ability to lead design strategy, mentor teams, and deliver impactful solutions at scale.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            More about me →
          </Link>
        </div>
      </section>
    </main>
  )
}
