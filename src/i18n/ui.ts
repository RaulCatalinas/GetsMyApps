import { Locale } from '@/types/locales'

export const ui = {
  [Locale.EN]: {
    'header.title': 'My apps',
    'header.apps': 'Apps',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',
    'hero.title': 'Useful tools.\nStraightforward.',
    'hero.subtitle':
      'Simple and practical apps, designed to help you in your day-to-day life.',
    'hero.badge': 'APPLICATIONS'
  },
  [Locale.ES]: {
    'header.title': 'Mis aplicaciones',
    'header.apps': 'Apps',
    'theme.light': 'Claro',
    'theme.dark': 'Oscuro',
    'theme.system': 'Sistema',
    'hero.title': 'Herramientas útiles.\nSin complicaciones.',
    'hero.subtitle':
      'Aplicaciones sencillas y prácticas, diseñadas para ayudarte en tu día a día.',
    'hero.badge': 'APLICACIONES'
  }
} as const
