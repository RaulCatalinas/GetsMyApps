import { Locale } from '@/types/locales'

const en = {
  'header.apps': 'Apps',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'theme.system': 'System',
  'hero.title': 'Useful tools.\nStraightforward.',
  'hero.subtitle':
    'Simple and practical apps, designed to help you in your day-to-day life.',
  'hero.badge': 'APPLICATIONS',
  'projects.inDevelopment': 'In development',
  'projects.available': 'Available',
  'projects.availableFor': 'Available for:',
  'projects.loading': 'Loading apps...',
  'projects.downloadText': 'Download',
  'projects.downloadIconAtlText': 'Download icon',
  'projects.dropdownSelectOsTitle': 'Select operating system',
  'projectsSection.exploreApps': 'Explore my apps',
  'projectsSection.exploreAppsSubtitle': 'Available now and coming soon.',
  'links.email': 'Get in touch',
  'seo.title': 'GetsMyApps',
  'seo.description':
    'Discover and download applications developed by Raúl Catalinas. Find useful tools designed to make everyday life easier.'
} as const

const es: Record<keyof typeof en, string> = {
  'header.apps': 'Apps',
  'theme.light': 'Claro',
  'theme.dark': 'Oscuro',
  'theme.system': 'Sistema',
  'hero.title': 'Herramientas útiles.\nSin complicaciones.',
  'hero.subtitle':
    'Aplicaciones sencillas y prácticas, diseñadas para ayudarte en tu día a día.',
  'hero.badge': 'APLICACIONES',
  'projects.inDevelopment': 'En desarrollo',
  'projects.available': 'Disponible',
  'projects.availableFor': 'Disponible para:',
  'projects.loading': 'Cargando apps...',
  'projects.downloadText': 'Descargar',
  'projects.downloadIconAtlText': 'Icono de descarga',
  'projects.dropdownSelectOsTitle': 'Selecciona sistema operativo',
  'projectsSection.exploreApps': 'Explora mis aplicaciones',
  'projectsSection.exploreAppsSubtitle': 'Disponibles ahora y próximamente.',
  'links.email': 'Contáctame',
  'seo.title': 'GetsMyApps',
  'seo.description':
    'Descubre y descarga las aplicaciones desarrolladas por Raúl Catalinas. Encuentra herramientas útiles diseñadas para facilitarte el día a día.'
} as const

export const ui = {
  [Locale.EN]: en,
  [Locale.ES]: es
} as const
