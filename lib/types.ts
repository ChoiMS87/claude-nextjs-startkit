export interface NavItem {
  title: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  disabled?: boolean
  external?: boolean
  badge?: string
}

export interface NavGroup {
  title?: string
  items: NavItem[]
}

export interface SiteConfig {
  name: string
  description: string
  url: string
}
