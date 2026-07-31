'use client'

import { useState } from 'react'
import TabNavigation from '@/components/TabNavigation'
import IntroductionTab from '@/components/tabs/IntroductionTab'
import SocialLinksTab from '@/components/tabs/SocialLinksTab'
import TechStackTab from '@/components/tabs/TechStackTab'
import GitHubStatsTab from '@/components/tabs/GitHubStatsTab'
import AddOnsTab from '@/components/tabs/AddOnsTab'
import PreviewTab from '@/components/tabs/PreviewTab'

export default function MainApp() {
  const [activeTab, setActiveTab] = useState('introduction')

  return (
    <div className="w-full">
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="mt-6">
        {activeTab === 'introduction' && <IntroductionTab />}
        {activeTab === 'social-links' && <SocialLinksTab />}
        {activeTab === 'tech-stack' && <TechStackTab />}
        {activeTab === 'github-stats' && <GitHubStatsTab />}
        {activeTab === 'add-ons' && <AddOnsTab />}
        {activeTab === 'preview' && <PreviewTab />}
      </div>
    </div>
  )
}
