export type TechCategory = 'frontend' | 'backend' | 'mobile' | 'devops' | 'database' | 'tool' | 'language'

export interface TechStackItem {
  name: string
  slug: string
  category: TechCategory
  color: string
  logoColor: string
}

export interface SocialLink {
  platform: string
  username: string
  url: string
  icon: string
}

export interface GitHubStats {
  showStats: boolean
  theme: string
  hide: string[]
  showLanguages: boolean
  languageLayout: 'compact' | 'default'
  showStreak: boolean
  showTrophies: boolean
}

export interface AddOn {
  visitorCounter: boolean
  visitorStyle: string
  devMeme: boolean
  techQuote: boolean
  buyMeACoffee: boolean
  buyMeACoffeeUrl: string
}

export interface GPRMState {
  introduction: {
    githubUsername: string
    title: string
    subtitle: string
    bio: string
  }
  socialLinks: SocialLink[]
  techStack: TechStackItem[]
  githubStats: GitHubStats
  addOns: AddOn
}
