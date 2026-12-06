import stylistic from '@stylistic/eslint-plugin'
import vue from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'

export default [
  {
    ignores: ['dist/**'],
  },
  {
    files: ['**/*.js'],
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/indent': ['error', 2],
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: { parser: vueParser },
    plugins: { vue },
    rules: {
      'vue/html-indent': ['error', 2],
      'vue/script-indent': ['error', 2],
    },
  },
]
