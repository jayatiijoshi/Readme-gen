import { Sparkles, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 text-center lg:py-32">
      {/* Decorative backgrounds */}
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 w-full max-w-[1200px] h-[500px] opacity-30 pointer-events-none">
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-purple-400 blur-[100px]" />
        <div className="absolute right-1/4 top-32 h-64 w-64 rounded-full bg-yellow-300 blur-[100px]" />
        <div className="absolute left-1/2 top-16 h-64 w-64 rounded-full bg-emerald-300 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-4xl px-4 relative z-10">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-bold text-orange-600 ring-1 ring-orange-200">
          <Sparkles className="h-4 w-4" />
          <span>Professional Grade Profiles</span>
        </div>
        
        <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
          Enterprise-Ready <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Profile READMEs</span> Powered by You
        </h1>
        
        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 sm:text-xl leading-relaxed">
          Generate a beautiful, data-rich GitHub profile README with just a few clicks. No markdown knowledge required. Trusted by world-class developers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-gray-900 px-8 py-4 text-base font-bold text-white shadow-xl shadow-gray-900/20 hover:bg-black hover:scale-105 transition-all">
            Start Building Free
            <ArrowRight className="h-5 w-5" />
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-gray-900 ring-1 ring-gray-200 hover:bg-gray-50 hover:scale-105 transition-all shadow-sm">
            View Examples
          </button>
        </div>
      </div>
    </section>
  )
}
