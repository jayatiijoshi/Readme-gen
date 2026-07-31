import { Heart } from 'lucide-react'

export default function Credits() {
  return (
    <section id="credits" className="py-24 bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-pink-500 shadow-lg shadow-red-500/20">
            <Heart className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="mb-6 text-4xl font-bold text-gray-900">Credits & Open Source</h2>
        <p className="mb-12 text-lg text-gray-600 max-w-2xl mx-auto">
          This project wouldn&apos;t be possible without these amazing open-source projects:
        </p>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
          <a
            href="https://github.com/anuraghazra/github-readme-stats"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
          >
            <h3 className="mb-2 font-bold text-gray-900 group-hover:text-purple-600">GitHub Readme Stats</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Dynamically generated stats for your github readmes</p>
          </a>
          
          <a
            href="https://github.com/ryo-ma/github-profile-trophy"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
          >
            <h3 className="mb-2 font-bold text-gray-900 group-hover:text-purple-600">GitHub Profile Trophies</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Add dynamically generated GitHub Stat Trophies on your readme</p>
          </a>

          <a
            href="https://github.com/denvercoder1/github-readme-streak-stats"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
          >
            <h3 className="mb-2 font-bold text-gray-900 group-hover:text-purple-600">GitHub Streak Stats</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Display your total contributions, current streak, and longest streak</p>
          </a>
          
          <a
            href="https://simpleicons.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
          >
            <h3 className="mb-2 font-bold text-gray-900 group-hover:text-purple-600">Simple Icons</h3>
            <p className="text-sm text-gray-500 leading-relaxed">SVG icons for popular brands</p>
          </a>

          <a
            href="https://shields.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
          >
            <h3 className="mb-2 font-bold text-gray-900 group-hover:text-purple-600">Shields.io</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Concise, consistent, and legible badges in SVG and raster format</p>
          </a>

          <a
            href="https://visitor-badge.laobi.icu/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-xl hover:-translate-y-1"
          >
            <h3 className="mb-2 font-bold text-gray-900 group-hover:text-purple-600">Visitor Badge</h3>
            <p className="text-sm text-gray-500 leading-relaxed">A badge generator to count visitors of your markdown file</p>
          </a>
        </div>
      </div>
    </section>
  )
}
