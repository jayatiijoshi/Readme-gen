'use client'

import { useGPRM } from '@/contexts/gprm-context'
import { User, Mail, MessageSquare } from 'lucide-react'

export default function IntroductionTab() {
  const { state, dispatch } = useGPRM()

  const handleInputChange = (field: keyof typeof state.introduction, value: string) => {
    dispatch({
      type: 'UPDATE_INTRODUCTION',
      payload: { [field]: value },
    })
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">1. Introduction</h2>
        <p className="mb-6 text-gray-500">
          Start by adding your GitHub username and a brief introduction.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <User className="h-4 w-4 text-purple-500" />
              GitHub Username
            </label>
            <input
              type="text"
              value={state.introduction.githubUsername}
              onChange={(e) => handleInputChange('githubUsername', e.target.value)}
              placeholder="e.g., sudiptoghosh"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Title</label>
            <input
              type="text"
              value={state.introduction.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="e.g., Senior Full Stack Developer"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-gray-700">Subtitle</label>
            <input
              type="text"
              value={state.introduction.subtitle}
              onChange={(e) => handleInputChange('subtitle', e.target.value)}
              placeholder="e.g., Building digital experiences that matter"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <MessageSquare className="h-4 w-4 text-purple-500" />
              Bio
            </label>
            <textarea
              value={state.introduction.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              placeholder="Write a short bio about yourself..."
              rows={4}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
