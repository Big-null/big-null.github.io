import type { Item, Node } from 'fumadocs-core/page-tree'
import { source } from './source'

export type WorkshopFactIcon = 'level' | 'audience' | 'language' | 'pages'

export interface WorkshopFact {
  icon: WorkshopFactIcon
  label: string
  value: string
}

export interface WorkshopLink {
  label: string
  url: string
  /** Open in a new tab and show an external-link arrow. */
  external?: boolean
  /** Language of the label, when it is not English. */
  lang?: string
}

export interface Workshop {
  /** Shown above the title. */
  eyebrow: string
  /** Short name, used where the full title would not fit (hero filters). */
  shortTitle: string
  title: string
  /** Title in the workshop's own language, when it has one. */
  nativeTitle?: string
  summary: string
  /** Page the card links to. */
  startUrl: string
  /** URL prefix used to count the pages that belong to this workshop. */
  baseUrl: string
  facts: WorkshopFact[]
  links: WorkshopLink[]
}

export const githubOrgUrl = 'https://github.com/Big-null'
export const siteRepoUrl = 'https://github.com/Big-null/big-null.github.io'

/**
 * Workshops shown on the home page. Add an entry here to list a new workshop;
 * the page count is read from the docs tree, so it stays correct on its own.
 */
export const workshops: Workshop[] = [
  {
    eyebrow: 'Life Is Possible Workshop',
    shortTitle: 'Life Is Possible',
    title: 'Build and deploy a progressive web app',
    nativeTitle: '生命教育 手機程式工作坊',
    summary:
      'Students go from a first HTML page to a live site on Vercel, working in a team to plan, code and present their own app.',
    startUrl: '/lifeIsPossible/overall',
    baseUrl: '/lifeIsPossible',
    facts: [
      {
        icon: 'level',
        label: 'Level',
        value: 'Easy to medium · Secondary school',
      },
      {
        icon: 'audience',
        label: 'Audience',
        value: 'Basic computer users new to coding',
      },
      {
        icon: 'language',
        label: 'Language',
        value: 'English materials, Cantonese tutoring',
      },
    ],
    links: [
      {
        label: '中文版',
        url: '/lifeIsPossible/overall-chinese',
        lang: 'zh-Hant',
      },
      {
        label: 'Workshop repository',
        url: 'https://github.com/Big-null/Life-is-Possible-Apps-workshop',
        external: true,
      },
    ],
  },
  {
    eyebrow: 'Generative AI',
    shortTitle: 'Generative AI',
    title: 'Techniques for Graphics Generation',
    summary:
      'Prompt large language models for text-to-video and text-to-code, and learn to write prompts the way a prompting engineer does.',
    startUrl: '/genAI',
    baseUrl: '/genAI',
    facts: [
      {
        icon: 'level',
        label: 'Level',
        value: 'Medium to advanced · Secondary school to university',
      },
      {
        icon: 'audience',
        label: 'Audience',
        value: 'Advanced computer users curious about prompting',
      },
    ],
    links: [
      {
        label: '中文版',
        url: '/genAI/lecture-01/lecture-01-chinese',
        lang: 'zh-Hant',
      },
    ],
  },
]

function countPages(nodes: Node[], baseUrl: string): number {
  let total = 0

  for (const node of nodes) {
    if (node.type === 'page') {
      if (node.url === baseUrl || node.url.startsWith(`${baseUrl}/`)) total++
    } else if (node.type === 'folder') {
      total += countPages(node.children, baseUrl)
    }
  }

  return total
}

/** Number of published pages under a workshop. */
export function getWorkshopPageCount(workshop: Workshop): number {
  return countPages(source.pageTree.children, workshop.baseUrl)
}

/** Number of published pages across every workshop. */
export function getTotalPageCount(): number {
  return workshops.reduce((total, workshop) => total + getWorkshopPageCount(workshop), 0)
}

export interface QuickLink {
  /** Sidebar label, so the link reads the same as the docs tree. */
  name: string
  url: string
}

function visitPages(nodes: Node[], callback: (page: Item) => void) {
  for (const node of nodes) {
    if (node.type === 'page') {
      callback(node)
    } else if (node.type === 'folder') {
      if (node.index) callback(node.index)
      visitPages(node.children, callback)
    }
  }
}

/**
 * First pages of a workshop, in reading order. Translated duplicates are
 * skipped because the workshop card already links to them.
 */
export function getWorkshopQuickLinks(workshop: Workshop, limit = 2): QuickLink[] {
  const translated = new Set(workshop.links.map((link) => link.url))
  const quickLinks: QuickLink[] = []

  visitPages(source.pageTree.children, (page) => {
    const inWorkshop =
      page.url === workshop.baseUrl || page.url.startsWith(`${workshop.baseUrl}/`)

    if (!inWorkshop || translated.has(page.url) || quickLinks.length >= limit) return

    quickLinks.push({
      name: typeof page.name === 'string' ? page.name : page.url,
      url: page.url,
    })
  })

  return quickLinks
}
