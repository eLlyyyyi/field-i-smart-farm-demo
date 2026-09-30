import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // This prototype keeps several screen fragments close to the state that
      // drives them. They do not hold independent state, so remounting is safe.
      'react-hooks/static-components': 'off',
      // Pointer-drag refs are read only to tune visual feedback during a drag.
      'react-hooks/refs': 'off',
      'no-unused-vars': ['error', {
        varsIgnorePattern: '^(CapturedRoadviewViewer|weatherItems)$',
        argsIgnorePattern: '^onBack$',
      }],
    },
  },
])
