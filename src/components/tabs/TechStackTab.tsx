'use client'

import { useGPRM } from '@/contexts/gprm-context'
import { Search, X } from 'lucide-react'
import { useState, useMemo } from 'react'
import { TECH_STACK_CATEGORIES, TECH_STACK_ITEMS, type TechCategory } from '@/lib/tech-stack-data'

export default function TechStackTab() {
  const { state, dispatch } = useGPRM()
  const [selectedCategory, setSelectedCategory] = useState<TechCategory | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTechStack = useMemo(() => {
    return TECH_STACK_ITEMS.filter((tech) => {
      const matchesCategory = selectedCategory === 'all' || tech.category === selectedCategory
      const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  const toggleTechStack = (tech: typeof TECH_STACK_ITEMS[0]) => {
    const isAlreadySelected = state.techStack.some((t) => t.name === tech.name)
    
    if (isAlreadySelected) {
      dispatch({ type: 'REMOVE_TECH_STACK', payload: tech.name })
    } else {
      dispatch({
        type: 'ADD_TECH_STACK',
        payload: {
          name: tech.name,
          slug: tech.slug,
          category: tech.category,
          color: tech.color,
          logoColor: tech.logoColor,
        },
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">3. Tech Stack</h2>
        <p className="mb-6 text-gray-500">
          Select technologies you use to display badges on your GitHub profile.
        </p>

        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {TECH_STACK_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="mb-3 text-sm font-semibold text-gray-700">Selected ({state.techStack.length})</h3>
          <div className="flex flex-wrap gap-2">
            {state.techStack.map((tech) => (
              <button
                key={tech.name}
                onClick={() => dispatch({ type: 'REMOVE_TECH_STACK', payload: tech.name })}
                className="group relative flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 hover:bg-red-50 hover:border-red-200 transition-colors shadow-sm"
              >
                <img
                  src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color.replace('#', '')}`}
                  alt={tech.name}
                  className="h-4 w-4"
                />
                <span className="text-sm font-medium text-gray-700 group-hover:text-red-600">{tech.name}</span>
                <X className="h-3 w-3 text-gray-400 group-hover:text-red-500" />
              </button>
            ))}
            {state.techStack.length === 0 && (
              <span className="text-sm text-gray-400">No technologies selected</span>
            )}
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredTechStack.map((tech) => {
              const isSelected = state.techStack.some((t) => t.name === tech.name)
              return (
                <button
                  key={tech.name}
                  onClick={() => toggleTechStack(tech)}
                  className={`flex items-center gap-3 rounded-xl border p-3 transition-all shadow-sm ${
                    isSelected
                      ? 'border-purple-500 bg-purple-50 ring-1 ring-purple-500'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <img
                    src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color.replace('#', '')}`}
                    alt={tech.name}
                    className="h-6 w-6"
                  />
                  <span className={`text-sm font-medium ${isSelected ? 'text-purple-700' : 'text-gray-700'}`}>
                    {tech.name}
                  </span>
                </button>
              )
            })}
          </div>
          {filteredTechStack.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>No technologies found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
