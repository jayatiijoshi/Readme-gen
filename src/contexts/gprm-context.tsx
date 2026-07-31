'use client'

import { createContext, useContext, useReducer, useEffect, useState, ReactNode } from 'react'
import { GPRMState, GitHubStats, SocialLink, TechStackItem, TechCategory, AddOn } from '@/types'

const INITIAL_STATE: GPRMState = {
  introduction: {
    githubUsername: '',
    title: 'Senior Full Stack Developer',
    subtitle: 'Building digital experiences that matter',
    bio: 'Passionate developer creating innovative solutions with modern technologies.',
  },
  socialLinks: [
    { platform: 'LinkedIn', username: '', url: '', icon: 'linkedin' },
    { platform: 'X', username: '', url: '', icon: 'x' },
    { platform: 'Instagram', username: '', url: '', icon: 'instagram' },
    { platform: 'YouTube', username: '', url: '', icon: 'youtube' },
    { platform: 'LeetCode', username: '', url: '', icon: 'leetcode' },
    { platform: 'Medium', username: '', url: '', icon: 'medium' },
    { platform: 'Dev.to', username: '', url: '', icon: 'devto' },
  ],
  techStack: [],
  githubStats: {
    showStats: true,
    theme: 'default',
    hide: [],
    showLanguages: true,
    languageLayout: 'compact',
    showStreak: true,
    showTrophies: true,
  },
  addOns: {
    visitorCounter: true,
    visitorStyle: 'flat',
    devMeme: false,
    techQuote: false,
    buyMeACoffee: false,
    buyMeACoffeeUrl: '',
  },
}

type GPRMAction =
  | { type: 'UPDATE_INTRODUCTION'; payload: Partial<GPRMState['introduction']> }
  | { type: 'UPDATE_SOCIAL_LINK'; payload: { index: number; link: Partial<SocialLink> } }
  | { type: 'ADD_SOCIAL_LINK'; payload: SocialLink }
  | { type: 'REMOVE_SOCIAL_LINK'; payload: number }
  | { type: 'ADD_TECH_STACK'; payload: TechStackItem }
  | { type: 'REMOVE_TECH_STACK'; payload: string }
  | { type: 'UPDATE_GITHUB_STATS'; payload: Partial<GitHubStats> }
  | { type: 'UPDATE_ADD_ONS'; payload: Partial<AddOn> }
  | { type: 'RESET' }

const GPRMContext = createContext<{
  state: GPRMState
  dispatch: React.Dispatch<GPRMAction>
  isValid: boolean
}>({
  state: INITIAL_STATE,
  dispatch: () => null,
  isValid: false,
})

function gprmReducer(state: GPRMState, action: GPRMAction): GPRMState {
  switch (action.type) {
    case 'UPDATE_INTRODUCTION':
      return {
        ...state,
        introduction: { ...state.introduction, ...action.payload },
      }
    case 'UPDATE_SOCIAL_LINK':
      return {
        ...state,
        socialLinks: state.socialLinks.map((link, index) =>
          index === action.payload.index ? { ...link, ...action.payload.link } : link
        ),
      }
    case 'ADD_SOCIAL_LINK':
      return {
        ...state,
        socialLinks: [...state.socialLinks, action.payload],
      }
    case 'REMOVE_SOCIAL_LINK':
      return {
        ...state,
        socialLinks: state.socialLinks.filter((_, index) => index !== action.payload),
      }
    case 'ADD_TECH_STACK':
      if (state.techStack.some((tech) => tech.name === action.payload.name)) {
        return state
      }
      return {
        ...state,
        techStack: [...state.techStack, action.payload],
      }
    case 'REMOVE_TECH_STACK':
      return {
        ...state,
        techStack: state.techStack.filter((tech) => tech.name !== action.payload),
      }
    case 'UPDATE_GITHUB_STATS':
      return {
        ...state,
        githubStats: { ...state.githubStats, ...action.payload },
      }
    case 'UPDATE_ADD_ONS':
      return {
        ...state,
        addOns: { ...state.addOns, ...action.payload },
      }
    case 'RESET':
      return INITIAL_STATE
    default:
      return state
  }
}

export function GPRMProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gprmReducer, INITIAL_STATE)
  const [isValid, setIsValid] = useState(false)

  useEffect(() => {
    const isValid = state.introduction.githubUsername.trim().length > 0
    setIsValid(isValid)
  }, [state.introduction.githubUsername])

  return (
    <GPRMContext.Provider value={{ state, dispatch, isValid }}>
      {children}
    </GPRMContext.Provider>
  )
}

export function useGPRM() {
  const context = useContext(GPRMContext)
  if (!context) {
    throw new Error('useGPRM must be used within a GPRMProvider')
  }
  return context
}
