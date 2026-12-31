import { oxfmt } from '@lumirelle/code-style/oxfmt'

export default oxfmt({
  ignorePatterns: [
    '/README.md',
    'benchmark/evidence.json',
    'benchmark/fixtures/**',
    'test/fixtures/**',
    'packages/config/test/fixtures/**',
  ],
})
