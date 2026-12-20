export interface Project {
  id: number
  name: string
  githubRepoURL: string
  descriptions: Descriptions
  logoURL: null | string
  packageURL: null | string
  inDevelopment: boolean
  platforms: Platform[]
  isApp: boolean
  technologies: string[]
}

export interface Descriptions {
  en: string
  es: string
}

export interface Platform {
  os: string
  downloadURL: null | string
  icon: string
}

export type Os = 'windows' | 'macos' | 'linux' | 'android' | 'ios'
