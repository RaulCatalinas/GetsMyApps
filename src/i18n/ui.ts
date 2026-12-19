import { Locale } from '@/types/locales'

export const ui = {
  [Locale.EN]: {
    'header.title': 'My apps',
    'header.apps': 'Apps',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System'
  },
  [Locale.ES]: {
    'header.title': 'Mis aplicaciones',
    'header.apps': 'Apps',
    'theme.light': 'Claro',
    'theme.dark': 'Oscuro',
    'theme.system': 'Sistema'
  }
} as const
