export const FEATURES = {
  howItWorks: false,
  newResearch: false,
  archive: false,
  docs: false,
  github: false,
  contactUs: false,
} as const

export type FeatureKey = keyof typeof FEATURES

export interface NavLinkConfig {
  id: FeatureKey
  label: string
  href: string
  external?: boolean
}

export const NAV_LINKS: NavLinkConfig[] = [
  { id: 'howItWorks', label: 'How it works', href: '#how-it-works' },
  { id: 'newResearch', label: 'New Research', href: '#new-research' },
  { id: 'archive', label: 'Archive', href: '/archive' },
  { id: 'docs', label: 'Docs', href: '/docs' },
  { id: 'github', label: 'GitHub', href: 'https://github.com', external: true },
  { id: 'contactUs', label: 'Contact us', href: '#contact' },
]
