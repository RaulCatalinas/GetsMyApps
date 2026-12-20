export interface ProjectAPI {
  id: number
  name: string
  github_repo_url: string
  descriptions: Descriptions
  logo_url: null | string
  package_url: null | string
  in_development: boolean
  platforms: Platform[]
  is_app: boolean
  technologies: string[]
}

export interface Descriptions {
  en: string
  es: string
}

export interface PlatformAPI {
  os: string
  download_url: null | string
  icon: string
}
