'use client'

import { cn } from '@/lib/utils'
import { Github, User, MessageSquare, Code, Layout, Settings, Eye } from 'lucide-react'

const TABS = [
  { id: 'introduction', label: 'Introduction', icon: User },
  { id: 'social-links', label: 'Social Links', icon: MessageSquare },
  { id: 'tech-stack', label: 'Tech Stack', icon: Code },
  { id: 'github-stats', label: 'GitHub Stats', icon: Layout },
  { id: 'add-ons', label: 'Add-ons', icon: Settings },
  { id: 'preview', label: 'Preview', icon: Eye },
] as const

interface TabNavigationProps {
  activeTab: string
  onTabChange: (tabId: string) => void
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const getTabClass = (tabId: string) => {
    return cn(
      'flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all',
      activeTab === tabId
        ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
        : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-900 border border-gray-100 shadow-sm'
    )
  }

  return (
    <div className="mb-8 overflow-x-auto pb-2">
      <div className="flex w-max gap-3 px-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={getTabClass(tab.id)}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}
