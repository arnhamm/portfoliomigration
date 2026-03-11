import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About</h1>

        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-xl text-gray-700 mb-6">
            <em>Hi, I'm Arnham.</em>
          </p>
          <p className="text-gray-700 mb-6">
            I believe great design goes beyond aesthetics, it's about impact, strategy, inclusion, and crafting meaningful experiences that drive real results.
          </p>
          <p className="text-gray-700 mb-6">
            I am a highly accomplished Principal Product Designer with extensive experience driving user-centered design and digital transformation across government, NGOs, and corporate sectors. Proven ability to lead design strategy, mentor teams, and deliver impactful solutions at scale. Passionate about applying design to solve complex problems and create accessible, intuitive experiences. Expertise in UX strategy, accessibility, and AI-driven design.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Key Skills</h2>
          <ul className="text-gray-700 space-y-2">
            <li>UX Strategy and Planning</li>
            <li>User Research (Quantitative and Qualitative)</li>
            <li>Accessibility and Inclusion</li>
            <li>UX Writing</li>
            <li>Design Thinking and Lateral Problem-Solving</li>
            <li>Stakeholder Management and Facilitation</li>
            <li>Communication and Presentation</li>
            <li>Cross-Functional Collaboration</li>
          </ul>

          <p className="text-gray-700 mt-8">
            Outside of design, you'll find me spending time with my family, exploring the outdoors, and enjoying water sports, live music, and Melbourne's diverse food scene.
          </p>
          <p className="text-gray-700 mt-6">
            If you're looking for design leadership, strategic consulting, or a voice for innovation, let's connect.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <a
            href="mailto:arnham.markac@gmail.com"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Get in touch
          </a>
        </div>

        <div className="mt-8">
          <Link
            href="/work"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to work
          </Link>
        </div>
      </div>
    </div>
  )
}
