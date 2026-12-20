import type { PlatformAPI, ProjectAPI } from '@/types/api'
import type { Platform, Project } from '@/types/projects'
import type { APIRoute } from 'astro'

const mapPlatform = (p: PlatformAPI): Platform => ({
  os: p.os,
  downloadURL: p.download_url,
  icon: p.icon
})

export const mapProject = (p: ProjectAPI): Project => ({
  id: p.id,
  name: p.name,
  githubRepoURL: p.github_repo_url,
  descriptions: p.descriptions,
  logoURL: p.logo_url,
  packageURL: p.package_url,
  inDevelopment: p.in_development,
  platforms: p.platforms.map(mapPlatform),
  isApp: p.is_app,
  technologies: p.technologies
})

export const GET: APIRoute = async () => {
  try {
    const res = await fetch('https://projects-api-0f61.onrender.com/apps')

    if (!res.ok) {
      return new Response(null, { status: res.status })
    }

    const data: ProjectAPI[] = await res.json()

    if (!Array.isArray(data)) {
      return new Response(null, { status: 502 })
    }

    const projects: Project[] = data.map(mapProject)

    return Response.json(projects)
  } catch (error) {
    console.error(error)
    return new Response(null, { status: 500 })
  }
}
