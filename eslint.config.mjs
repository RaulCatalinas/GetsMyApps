// @ts-check

import pluginAstro from 'eslint-plugin-astro'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import pluginReact from 'eslint-plugin-react'
import tseslint from 'typescript-eslint'

export default [
  // Astro
  ...pluginAstro.configs['flat/recommended'],
  ...pluginAstro.configs['flat/jsx-a11y-strict'],

  {
    files: ['**/*.astro'],
    rules: {
      'astro/no-set-html-directive': 'error'
    }
  },

  // React
  {
    ...pluginReact.configs.flat.recommended,
    ...pluginReact.configs.flat['jsx-runtime'],
    ...jsxA11y.flatConfigs.strict,
    files: ['**/*.tsx']
  },

  // TypeScript
  {
    ...tseslint.configs.strict,
    ...tseslint.configs.stylistic,
    files: ['**/*.{ts,tsx}']
  }
]
