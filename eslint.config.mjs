// @ts-check

import pluginAstro from 'eslint-plugin-astro'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import pluginReact from 'eslint-plugin-react'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig([
  // Astro
  {
    files: ['**/*.astro'],
    extends: [
      pluginAstro.configs['flat/recommended'],
      pluginAstro.configs['flat/jsx-a11y-strict']
    ],
    rules: {
      'astro/no-set-html-directive': 'error'
    }
  },

  // TypeScript
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.strict, tseslint.configs.stylistic]
  },

  // React
  {
    files: ['**/*.tsx'],
    extends: [
      pluginReact.configs.flat.recommended,
      pluginReact.configs.flat['jsx-runtime'],
      jsxA11y.flatConfigs.strict
    ],
    settings: {
      react: { version: '19.3' }
    }
  }
])
