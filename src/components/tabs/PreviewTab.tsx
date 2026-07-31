'use client'

import { useGPRM } from '@/contexts/gprm-context'
import { generateReadme } from '@/lib/markdown'
import ReactMarkdown from 'react-markdown'
import { Copy, Download } from 'lucide-react'

export default function PreviewTab() {
  const { state } = useGPRM()
  const markdown = generateReadme(state)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(markdown)
    alert('Markdown copied to clipboard!')
  }

  const downloadFile = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'README.md'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">6. Preview & Export</h2>
        <p className="mb-4 text-gray-500">
          Review the rendered README and copy or download the markdown source.
        </p>

        {/* Action buttons */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-bold text-white hover:bg-purple-700 hover:scale-105 transition-all shadow-md shadow-purple-500/20"
          >
            <Copy className="h-4 w-4" />
            Copy Code
          </button>
          <button
            onClick={downloadFile}
            className="flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-bold text-white hover:bg-black hover:scale-105 transition-all shadow-md shadow-gray-900/20"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
        </div>

        {/* Live preview */}
        <div className="prose max-w-none rounded-xl border border-gray-200 bg-gray-50 p-6 text-gray-800 shadow-inner">
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
