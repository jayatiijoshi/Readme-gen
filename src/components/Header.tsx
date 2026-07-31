import Link from 'next/link'
import { Github, Moon, Sun } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-gray-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/20">
              <Github className="h-6 w-6" />
            </div>
            <span>ReadmeMaker</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-sm font-semibold text-gray-600 hover:text-purple-600 transition-colors">
              Features
            </Link>
            <Link href="#faq" className="text-sm font-semibold text-gray-600 hover:text-purple-600 transition-colors">
              FAQ
            </Link>
            <Link href="#credits" className="text-sm font-semibold text-gray-600 hover:text-purple-600 transition-colors">
              Credits
            </Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Garvittt-API/README-maker"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-gray-800 transition-colors"
            >
              Star on GitHub
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
