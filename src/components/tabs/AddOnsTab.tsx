'use client'

import { useGPRM } from '@/contexts/gprm-context'
import { Coffee, Eye, RefreshCw, MessageSquare } from 'lucide-react'

export default function AddOnsTab() {
  const { state, dispatch } = useGPRM()

  const handleToggle = (field: keyof typeof state.addOns, value: boolean | string) => {
    dispatch({
      type: 'UPDATE_ADD_ONS',
      payload: { [field]: value },
    })
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">5. Add‑Ons & Extras</h2>
        <p className="mb-6 text-gray-500">Enable optional badges and integrations for your profile.</p>

        {/* Visitor Counter */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
          <label className="text-sm font-semibold text-gray-700">Visitor Counter Badge</label>
          <button
            onClick={() => handleToggle('visitorCounter', !state.addOns.visitorCounter)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              state.addOns.visitorCounter ? 'bg-purple-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                state.addOns.visitorCounter ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
        {state.addOns.visitorCounter && (
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Style</label>
            <select
              value={state.addOns.visitorStyle}
              onChange={(e) => handleToggle('visitorStyle', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all shadow-sm"
            >
              <option value="flat">Flat</option>
              <option value="flat-square">Flat Square</option>
              <option value="plastic">Plastic</option>
              <option value="for-the-badge">For the Badge</option>
            </select>
          </div>
        )}

        {/* Random Dev Meme */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
          <label className="text-sm font-semibold text-gray-700">Random Dev Meme</label>
          <button
            onClick={() => handleToggle('devMeme', !state.addOns.devMeme)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              state.addOns.devMeme ? 'bg-purple-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                state.addOns.devMeme ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Random Tech Quote */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
          <label className="text-sm font-semibold text-gray-700">Random Tech Quote</label>
          <button
            onClick={() => handleToggle('techQuote', !state.addOns.techQuote)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              state.addOns.techQuote ? 'bg-purple-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                state.addOns.techQuote ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Buy Me a Coffee */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-purple-200">
          <label className="text-sm font-semibold text-gray-700">Buy Me a Coffee / Ko‑fi</label>
          <button
            onClick={() => handleToggle('buyMeACoffee', !state.addOns.buyMeACoffee)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              state.addOns.buyMeACoffee ? 'bg-purple-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                state.addOns.buyMeACoffee ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
        {state.addOns.buyMeACoffee && (
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Link</label>
            <input
              type="url"
              value={state.addOns.buyMeACoffeeUrl}
              onChange={(e) => handleToggle('buyMeACoffeeUrl', e.target.value)}
              placeholder="https://buymeacoffee.com/yourname"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all shadow-sm"
            />
          </div>
        )}
      </div>
    </div>
  )
}
