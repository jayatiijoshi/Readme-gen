'use client'

import { useGPRM } from '@/contexts/gprm-context'
import { Trash2, Plus } from 'lucide-react'

interface SocialPlatform {
  id: string
  name: string
  icon: string
  urlPattern: string
  color: string
}

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  { id: 'linkedin', name: 'LinkedIn', icon: 'linkedin', urlPattern: 'https://linkedin.com/in/', color: 'bg-blue-600' },
  { id: 'x', name: 'X (Twitter)', icon: 'x', urlPattern: 'https://x.com/', color: 'bg-gray-900' },
  { id: 'instagram', name: 'Instagram', icon: 'instagram', urlPattern: 'https://instagram.com/', color: 'bg-pink-600' },
  { id: 'youtube', name: 'YouTube', icon: 'youtube', urlPattern: 'https://youtube.com/@', color: 'bg-red-600' },
  { id: 'leetcode', name: 'LeetCode', icon: 'leetcode', urlPattern: 'https://leetcode.com/', color: 'bg-yellow-500' },
  { id: 'medium', name: 'Medium', icon: 'medium', urlPattern: 'https://medium.com/@', color: 'bg-black' },
  { id: 'devto', name: 'Dev.to', icon: 'devto', urlPattern: 'https://dev.to/', color: 'bg-gray-700' },
]

export default function SocialLinksTab() {
  const { state, dispatch } = useGPRM()

  const handleLinkChange = (index: number, field: keyof typeof state.socialLinks[0], value: string) => {
    dispatch({
      type: 'UPDATE_SOCIAL_LINK',
      payload: { index, link: { [field]: value } },
    })
  }

  const removeSocialLink = (index: number) => {
    dispatch({ type: 'REMOVE_SOCIAL_LINK', payload: index })
  }

  const addSocialLink = (platform: SocialPlatform) => {
    const existingIndex = state.socialLinks.findIndex((link) => link.platform === platform.name)
    
    if (existingIndex >= 0) {
      dispatch({
        type: 'UPDATE_SOCIAL_LINK',
        payload: { index: existingIndex, link: { username: '', url: platform.urlPattern } },
      })
    } else {
      dispatch({
        type: 'ADD_SOCIAL_LINK',
        payload: {
          platform: platform.name,
          username: '',
          url: platform.urlPattern,
          icon: platform.icon,
        },
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">2. Social Links</h2>
        <p className="mb-6 text-gray-500">
          Add your social media profiles to display on your GitHub profile.
        </p>

        <div className="mb-8">
          <label className="mb-3 block text-sm font-semibold text-gray-700">Available Platforms</label>
          <div className="flex flex-wrap gap-2">
            {SOCIAL_PLATFORMS.map((platform) => {
              const isSelected = state.socialLinks.some((link) => link.platform === platform.name)
              
              return (
                <button
                  key={platform.id}
                  onClick={() => addSocialLink(platform)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all shadow-sm ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-purple-500/20'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {platform.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-4">
          {state.socialLinks.map((link, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-gray-50 p-5 md:flex-row md:items-center transition-all hover:border-purple-200"
            >
              <div className="flex flex-1 flex-col gap-4 md:flex-row md:items-center">
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-semibold text-gray-500 uppercase tracking-wider">Platform</label>
                  <input
                    type="text"
                    value={link.platform}
                    readOnly
                    className="w-full rounded-lg border border-transparent bg-gray-100 px-4 py-2.5 text-sm text-gray-600 font-medium"
                  />
                </div>
                
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-semibold text-gray-500 uppercase tracking-wider">Username</label>
                  <input
                    type="text"
                    value={link.username}
                    onChange={(e) => handleLinkChange(index, 'username', e.target.value)}
                    placeholder="Your username"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all shadow-sm"
                  />
                </div>
                
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-semibold text-gray-500 uppercase tracking-wider">Custom URL (Optional)</label>
                  <input
                    type="text"
                    value={link.url}
                    onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all shadow-sm"
                  />
                </div>
              </div>
              
              <button
                onClick={() => removeSocialLink(index)}
                className="mt-4 md:mt-0 rounded-full p-2.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                title="Remove link"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}

          {state.socialLinks.length === 0 && (
            <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
              <p>No social links added yet. Select platforms from above.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
