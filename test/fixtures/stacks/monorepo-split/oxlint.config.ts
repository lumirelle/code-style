import { oxlint } from '@lumirelle/code-style/oxlint'

export default oxlint({
  jest: {
    files: ['tests/jest/**/*.test.js'],
  },
  vitest: {
    files: ['tests/vitest/**/*.test.js'],
  },
})
