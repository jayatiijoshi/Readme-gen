import { GPRMState, TechStackItem } from '@/types'

function buildTechStackBadges(techStack: TechStackItem[]): string {
  if (techStack.length === 0) return ''
  const badges = techStack.map((tech) => {
    const name = encodeURIComponent(tech.name)
    const color = tech.color.replace('#', '')
    const logoColor = tech.logoColor.replace('#', '')
    // Use simple-icons together with shields.io for uniform badges
    return `![${tech.name}](https://img.shields.io/badge/${name}-${color}?style=for-the-badge&logo=${name.toLowerCase()}&logoColor=${logoColor})`
  })
  return badges.join(' ')
}

export function generateReadme(state: GPRMState): string {
  const { introduction, socialLinks, techStack, githubStats, addOns } = state

  const lines: string[] = []

  // Introduction: title, subtitle, bio centered
  lines.push(`<div align="center">`)
  lines.push(`<h1>${introduction.title}</h1>`)
  lines.push(`<h3>${introduction.subtitle}</h3>`)
  lines.push(`<p>${introduction.bio}</p>`)
  lines.push(`</div>`)
  lines.push('')

  // Social links badges
  if (socialLinks.length > 0) {
    const socialBadges = socialLinks
      .filter((link) => link.username.trim().length > 0)
      .map((link) => {
        const encoded = encodeURIComponent(link.url)
        return `[${link.platform}](${link.url})`
      })
      .join(' • ')
    lines.push(socialBadges)
    lines.push('')
  }

  // Tech stack badges
  const techBadges = buildTechStackBadges(techStack)
  if (techBadges) {
    lines.push(techBadges)
    lines.push('')
  }

  // GitHub stats cards
  const username = introduction.githubUsername.trim()
  if (username) {
    if (githubStats.showStats) {
      const hideParams = githubStats.hide.length > 0 ? `&hide=${githubStats.hide.join(',')}` : ''
      lines.push(`![GitHub stats](https://github-readme-stats.vercel.app/api?username=${username}&theme=${githubStats.theme}${hideParams})`)
    }
    if (githubStats.showLanguages) {
      lines.push(`![Top Langs](https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=${githubStats.languageLayout}&theme=${githubStats.theme})`)
    }
    if (githubStats.showStreak) {
      lines.push(`![GitHub streak](https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=${githubStats.theme})`)
    }
    if (githubStats.showTrophies) {
      lines.push(`![GitHub trophies](https://github-profile-trophy.vercel.app/?username=${username}&theme=${githubStats.theme})`)
    }
  }

  // Add‑ons badges
  if (addOns.visitorCounter && username) {
    lines.push(`![Visitor Count](https://visitor-badge.laobi.icu/badge?page_id=${username}&${addOns.visitorStyle})`)
  }
  if (addOns.devMeme) {
    lines.push(`![Dev Meme](https://github.com/karan/Projects/blob/master/DevMeme.png?raw=true)`)
  }
  if (addOns.techQuote) {
    lines.push(`> "${'Technology is best when it brings people together.'}"`)
  }
  if (addOns.buyMeACoffee && addOns.buyMeACoffeeUrl) {
    lines.push(`[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-%23FF813F?style=for-the-badge&logo=buy%20me%20a%20coffee&logoColor=white)](${addOns.buyMeACoffeeUrl})`)
  }

  // Footer note
  lines.push('\n---')
  lines.push('Generated with **Profile ReadMe Maker**')

  return lines.join('\n')
}
