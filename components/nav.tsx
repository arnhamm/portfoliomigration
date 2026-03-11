import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Arnham Markac Designs
          </Link>
          <div className="flex gap-6">
            <Link href="/work" className="text-gray-700 hover:text-gray-900 font-medium">
              Work
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 font-medium">
              About
            </Link>
            <a
              href="mailto:arnham.markac@gmail.com"
              className="text-gray-700 hover:text-gray-900 font-medium"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
