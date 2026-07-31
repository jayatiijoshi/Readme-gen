import { GPRMProvider } from '@/contexts/gprm-context'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import MainApp from '@/components/MainApp'
import FAQ from '@/components/FAQ'
import Credits from '@/components/Credits'

export default function Home() {
  return (
    <GPRMProvider>
      <div className="min-h-screen bg-[#fafbfc] text-gray-900">
        <Header />
        
        <main>
          <Hero />
          
          <section className="container mx-auto px-4 pb-20">
            <MainApp />
          </section>
          
          <FAQ />
          <Credits />
        </main>
        
        <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Profile ReadMe Maker. Built by <a href="https://github.com/Garvittt-API" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Garvittt-API</a>.</p>
        </footer>
      </div>
    </GPRMProvider>
  )
}
