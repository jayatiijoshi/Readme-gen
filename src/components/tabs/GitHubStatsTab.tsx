'use client'

import { useGPRM } from '@/contexts/gprm-context'
import { Github, Trophy, Activity, BarChart, TrendingUp, Layout } from 'lucide-react'

const THEMES = [
  { name: 'default', label: 'Default' },
  { name: 'dark', label: 'Dark' },
  { name: 'light', label: 'Light' },
  { name: 'transparent', label: 'Transparent' },
  { name: 'radical', label: 'Radical' },
  { name: 'merko', label: 'Merko' },
  { name: 'gruvbox', label: 'Gruvbox' },
  { name: 'tokyonight', label: 'Tokyo Night' },
  { name: 'onedark', label: 'One Dark' },
  { name: 'cobalt', label: 'Cobalt' },
  { name: 'synthwave', label: 'Synthwave' },
  { name: 'highcontrast', label: 'High Contrast' },
]

export default function GitHubStatsTab() {
  const { state, dispatch } = useGPRM()

  // Updated type definition to accept string[]
  const handleToggle = (field: keyof typeof state.githubStats, value: boolean | string | string[]) => {
    dispatch({
      type: 'UPDATE_GITHUB_STATS',
      payload: { [field]: value },
    })
  }

  const toggleStatHide = (stat: string) => {
    const currentHidden = [...state.githubStats.hide]
    const index = currentHidden.indexOf(stat)
    
    if (index >= 0) {
      currentHidden.splice(index, 1)
    } else {
      currentHidden.push(stat)
    }
    
    handleToggle('hide', currentHidden)
  }

  const STATS_OPTIONS = ['stars', 'commits', 'prs', 'issues', 'contribs']

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">4. GitHub Stats & Dynamic Cards</h2>
        <p className="mb-6 text-gray-500">
          Configure which GitHub statistics and cards to display on your profile.
        </p>

        {/* GitHub Readme Stats */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900">GitHub Readme Stats</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
              <label className="text-sm font-semibold text-gray-700">Show Stats Card</label>
              <button
                onClick={() => handleToggle('showStats', !state.githubStats.showStats)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  state.githubStats.showStats ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    state.githubStats.showStats ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Theme</label>
              <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
                {THEMES.map((theme) => (
                  <button
                    key={theme.name}
                    onClick={() => handleToggle('theme', theme.name)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all shadow-sm ${
                      state.githubStats.theme === theme.name
                        ? 'bg-purple-600 text-white shadow-purple-500/20'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-gray-700">Hide Stats</label>
              <div className="flex flex-wrap gap-3">
                {STATS_OPTIONS.map((stat) => (
                  <button
                    key={stat}
                    onClick={() => toggleStatHide(stat)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all shadow-sm ${
                      state.githubStats.hide.includes(stat)
                        ? 'bg-red-500 text-white shadow-red-500/20'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {stat.charAt(0).toUpperCase() + stat.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Most Used Languages */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Layout className="h-5 w-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-gray-900">Most Used Languages</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
              <label className="text-sm font-semibold text-gray-700">Show Languages Card</label>
              <button
                onClick={() => handleToggle('showLanguages', !state.githubStats.showLanguages)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  state.githubStats.showLanguages ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    state.githubStats.showLanguages ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {state.githubStats.showLanguages && (
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700">Layout</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleToggle('languageLayout', 'compact')}
                    className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-medium transition-all shadow-sm ${
                      state.githubStats.languageLayout === 'compact'
                        ? 'bg-purple-600 text-white shadow-purple-500/20'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Compact
                  </button>
                  <button
                    onClick={() => handleToggle('languageLayout', 'default')}
                    className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-medium transition-all shadow-sm ${
                      state.githubStats.languageLayout === 'default'
                        ? 'bg-purple-600 text-white shadow-purple-500/20'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Default
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* GitHub Streak Stats */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold text-gray-900">GitHub Streak Stats</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
              <label className="text-sm font-semibold text-gray-700">Show Streak Stats</label>
              <button
                onClick={() => handleToggle('showStreak', !state.githubStats.showStreak)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  state.githubStats.showStreak ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    state.githubStats.showStreak ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* GitHub Profile Trophies */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="h-5 w-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-gray-900">GitHub Profile Trophies</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
              <label className="text-sm font-semibold text-gray-700">Show Trophies</label>
              <button
                onClick={() => handleToggle('showTrophies', !state.githubStats.showTrophies)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  state.githubStats.showTrophies ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    state.githubStats.showTrophies ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
